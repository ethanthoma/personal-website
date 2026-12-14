package internal

type PiPlugin struct {
	Name        string
	Description string
}

func (p PiPlugin) Package() string { return "@ethanthoma/" + p.Name }

var PiPlugins = []PiPlugin{
	{"pi-goal", "Keep Pi working toward a goal within a turn or cost budget."},
	{"pi-tools", "Search files, monitor commands, and control Chromium from Pi."},
	{"pi-compact", "Compact conversation history in the background while Pi works."},
}
