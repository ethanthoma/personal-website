package cache

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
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
		counts, err := fetchDownloads(client)
		if err != nil {
			log.Printf("npm: %v", err)
			time.Sleep(5 * time.Minute)
			continue
		}
		downloads.Store(&counts)
		time.Sleep(time.Hour)
	}
}

func fetchDownloads(client *http.Client) (DownloadCounts, error) {
	resp, err := client.Get("https://registry.npmjs.org/-/v1/search?text=maintainer:ethanthoma&size=250")
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("registry search: %s", resp.Status)
	}
	var result struct {
		Objects []struct {
			Package   struct{ Name string }
			Downloads struct{ Monthly *int64 }
		}
	}
	if err := json.NewDecoder(io.LimitReader(resp.Body, 1<<20)).Decode(&result); err != nil {
		return nil, err
	}
	counts := make(DownloadCounts)
	for _, item := range result.Objects {
		if n := item.Downloads.Monthly; n != nil && *n >= 0 {
			counts[item.Package.Name] = *n
		}
	}
	return counts, nil
}
