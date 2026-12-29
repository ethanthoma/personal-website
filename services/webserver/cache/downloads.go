package cache

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"maps"
	"net/http"
	"personal-website/internal"
	"sync/atomic"
	"time"
)

type DownloadCounts map[string]int64

var downloads atomic.Pointer[DownloadCounts]

const (
	npmMaxChunkDays = 365
	npmMaxChunks    = 50
)

func AllTimeDownloads() DownloadCounts {
	if counts := downloads.Load(); counts != nil {
		return *counts
	}
	return nil
}

func RefreshDownloads() {
	client := &http.Client{Timeout: 8 * time.Second}
	for {
		counts := make(DownloadCounts)
		maps.Copy(counts, AllTimeDownloads())
		delay := time.Hour
		now := time.Now().UTC()
		for _, release := range internal.Releases {
			count, err := fetchReleaseDownloads(client, release, now)
			if err != nil {
				log.Printf("downloads: %s: %v", release.Package, err)
				delay = 5 * time.Minute
				continue
			}
			counts[release.Package] = count
		}
		downloads.Store(&counts)
		time.Sleep(delay)
	}
}

func fetchReleaseDownloads(client *http.Client, release internal.Release, now time.Time) (int64, error) {
	switch release.Source {
	case internal.ReleaseSourceNPM:
		return fetchNPMAllTimeDownloads(client, release.Package, release.Since, now)
	case internal.ReleaseSourceThunderstore:
		return fetchThunderstoreDownloads(client, release.Package)
	default:
		return 0, fmt.Errorf("unknown release source %d", release.Source)
	}
}

type dateRange struct {
	start string
	end   string
}

// npm clamps any single point-downloads query to ~18 months, so split into
// disjoint 365-day inclusive ranges from publish date through today.
func npmDateChunks(since string, now time.Time) ([]dateRange, error) {
	startDate, err := time.Parse("2006-01-02", since)
	if err != nil {
		return nil, fmt.Errorf("parse since date %q: %w", since, err)
	}
	today := time.Date(now.Year(), now.Month(), now.Day(), 0, 0, 0, 0, time.UTC)
	if startDate.After(today) {
		return nil, nil
	}
	var ranges []dateRange
	for cur := startDate; !cur.After(today); {
		if len(ranges) >= npmMaxChunks {
			return nil, fmt.Errorf("date range exceeds %d chunks", npmMaxChunks)
		}
		end := cur.AddDate(0, 0, npmMaxChunkDays-1)
		if end.After(today) {
			end = today
		}
		ranges = append(ranges, dateRange{
			start: cur.Format("2006-01-02"),
			end:   end.Format("2006-01-02"),
		})
		cur = end.AddDate(0, 0, 1)
	}
	return ranges, nil
}

func fetchNPMAllTimeDownloads(client *http.Client, pkg, since string, now time.Time) (int64, error) {
	chunks, err := npmDateChunks(since, now)
	if err != nil {
		return 0, err
	}
	var total int64
	for _, chunk := range chunks {
		url := fmt.Sprintf("https://api.npmjs.org/downloads/point/%s:%s/%s", chunk.start, chunk.end, pkg)
		resp, err := client.Get(url)
		if err != nil {
			return 0, err
		}
		var result struct {
			Package   string
			Downloads *int64
		}
		status := resp.Status
		statusCode := resp.StatusCode
		decodeErr := json.NewDecoder(io.LimitReader(resp.Body, 4096)).Decode(&result)
		resp.Body.Close()
		if statusCode != http.StatusOK {
			return 0, fmt.Errorf("npm downloads: %s", status)
		}
		if decodeErr != nil {
			return 0, decodeErr
		}
		if result.Package != pkg || result.Downloads == nil || *result.Downloads < 0 {
			return 0, fmt.Errorf("invalid npm download response")
		}
		total += *result.Downloads
	}
	return total, nil
}

func fetchThunderstoreDownloads(client *http.Client, pkg string) (int64, error) {
	url := "https://thunderstore.io/api/v1/package-metrics/" + pkg + "/"
	resp, err := client.Get(url)
	if err != nil {
		return 0, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return 0, fmt.Errorf("thunderstore metrics: %s", resp.Status)
	}
	var result struct {
		Downloads *int64 `json:"downloads"`
	}
	if err := json.NewDecoder(io.LimitReader(resp.Body, 4096)).Decode(&result); err != nil {
		return 0, err
	}
	if result.Downloads == nil || *result.Downloads < 0 {
		return 0, fmt.Errorf("invalid thunderstore metrics response")
	}
	return *result.Downloads, nil
}
