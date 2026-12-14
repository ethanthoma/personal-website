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

func MonthlyDownloads() DownloadCounts {
	if counts := downloads.Load(); counts != nil {
		return *counts
	}
	return nil
}

func RefreshDownloads() {
	client := &http.Client{Timeout: 5 * time.Second}
	for {
		counts := make(DownloadCounts)
		maps.Copy(counts, MonthlyDownloads())
		delay := time.Hour
		for _, plugin := range internal.PiPlugins {
			name := plugin.Package()
			count, err := fetchDownloads(client, name)
			if err != nil {
				log.Printf("npm: %s: %v", name, err)
				delay = 5 * time.Minute
				continue
			}
			counts[name] = count
		}
		downloads.Store(&counts)
		time.Sleep(delay)
	}
}

func fetchDownloads(client *http.Client, name string) (int64, error) {
	resp, err := client.Get("https://api.npmjs.org/downloads/point/last-month/" + name)
	if err != nil {
		return 0, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return 0, fmt.Errorf("downloads: %s", resp.Status)
	}
	var result struct {
		Package   string
		Downloads *int64
	}
	if err := json.NewDecoder(io.LimitReader(resp.Body, 4096)).Decode(&result); err != nil {
		return 0, err
	}
	if result.Package != name || result.Downloads == nil || *result.Downloads < 0 {
		return 0, fmt.Errorf("invalid download response")
	}
	return *result.Downloads, nil
}
