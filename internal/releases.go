package internal

type ReleaseSource uint8

const (
	ReleaseSourceNPM ReleaseSource = iota + 1
	ReleaseSourceThunderstore
)

type Release struct {
	Name        string
	Package     string
	Platform    string
	Description string
	Source      ReleaseSource
	URL         string
	Since       string
}

var Releases = []Release{
	{
		Name:        "pi-goal",
		Package:     "@ethanthoma/pi-goal",
		Platform:    "Pi",
		Description: "Keep Pi working toward a goal within a turn or cost budget.",
		Source:      ReleaseSourceNPM,
		URL:         "https://www.npmjs.com/package/@ethanthoma/pi-goal",
		Since:       "2026-11-17",
	},
	{
		Name:        "pi-tools",
		Package:     "@ethanthoma/pi-tools",
		Platform:    "Pi",
		Description: "Search files, monitor commands, and control Chromium from Pi.",
		Source:      ReleaseSourceNPM,
		URL:         "https://www.npmjs.com/package/@ethanthoma/pi-tools",
		Since:       "2026-12-11",
	},
	{
		Name:        "pi-compact",
		Package:     "@ethanthoma/pi-compact",
		Platform:    "Pi",
		Description: "Compact conversation history in the background while Pi works.",
		Source:      ReleaseSourceNPM,
		URL:         "https://www.npmjs.com/package/@ethanthoma/pi-compact",
		Since:       "2026-12-13",
	},
	{
		Name:        "Mod Settings",
		Package:     "holyfurries/ModSettings",
		Platform:    "Schedule I",
		Description: "Adds a Mods tab to the game's settings screen with switches, sliders, and dropdowns.",
		Source:      ReleaseSourceThunderstore,
		URL:         "https://thunderstore.io/c/schedule-i/p/holyfurries/ModSettings/",
	},
	{
		Name:        "Clear Minimap",
		Package:     "holyfurries/ClearMinimap",
		Platform:    "Schedule I",
		Description: "A square minimap showing teammates, properties, active deals, and objectives.",
		Source:      ReleaseSourceThunderstore,
		URL:         "https://thunderstore.io/c/schedule-i/p/holyfurries/ClearMinimap/",
	},
	{
		Name:        "Casino Ledger",
		Package:     "holyfurries/CasinoLedger",
		Platform:    "Schedule I",
		Description: "Tracks each player's casino profit and loss, with live standings and day-end summaries.",
		Source:      ReleaseSourceThunderstore,
		URL:         "https://thunderstore.io/c/schedule-i/p/holyfurries/CasinoLedger/",
	},
	{
		Name:        "Coordinated Police",
		Package:     "holyfurries/CoordinatedPolice",
		Platform:    "Schedule I",
		Description: "Coordinated pursuits, searches, and police responses that scale with offense severity.",
		Source:      ReleaseSourceThunderstore,
		URL:         "https://thunderstore.io/c/schedule-i/p/holyfurries/CoordinatedPolice/",
	},
	{
		Name:        "Death Notices",
		Package:     "holyfurries/DeathNotices",
		Platform:    "Schedule I",
		Description: "Death announcements based on how you died, with extra commentary for repeat deaths.",
		Source:      ReleaseSourceThunderstore,
		URL:         "https://thunderstore.io/c/schedule-i/p/holyfurries/DeathNotices/",
	},
}
