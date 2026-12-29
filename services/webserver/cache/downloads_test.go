package cache

import (
	"testing"
	"time"
)

func TestNPMDateChunksDisjointAndComplete(t *testing.T) {
	now := time.Date(2029, 4, 15, 18, 0, 0, 0, time.UTC)
	chunks, err := npmDateChunks("2026-11-17", now)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if len(chunks) != 3 {
		t.Fatalf("expected 3 chunks across ~2.4 years, got %d (%v)", len(chunks), chunks)
	}
	if chunks[0].start != "2026-11-17" {
		t.Fatalf("expected start 2026-11-17, got %s", chunks[0].start)
	}
	if chunks[len(chunks)-1].end != "2029-04-15" {
		t.Fatalf("expected end 2029-04-15, got %s", chunks[len(chunks)-1].end)
	}
	for i := range chunks {
		s, err := time.Parse("2006-01-02", chunks[i].start)
		if err != nil {
			t.Fatalf("bad start: %v", err)
		}
		e, err := time.Parse("2006-01-02", chunks[i].end)
		if err != nil {
			t.Fatalf("bad end: %v", err)
		}
		days := int(e.Sub(s)/(24*time.Hour)) + 1
		if days < 1 || days > npmMaxChunkDays {
			t.Fatalf("chunk %d invalid span %d days", i, days)
		}
		if i > 0 {
			prevEnd, _ := time.Parse("2006-01-02", chunks[i-1].end)
			if !s.Equal(prevEnd.AddDate(0, 0, 1)) {
				t.Fatalf("gap or overlap between chunk %d (%s) and %d (%s)", i-1, chunks[i-1].end, i, chunks[i].start)
			}
		}
	}
}
