# Tmux trick

## Open new window or split pane with the same directory
```
bind c new-window      -c "#{pane_current_path}"
bind | split-window -h -c "#{pane_current_path}"
bind - split-window -v -c "#{pane_current_path}"
```

## Use tmuxp
Use `tmuxp` to freeze and load a session with config file(json or yaml).

### Install
```bash
pip install --user tmuxp
```

### Load
```bash
tmuxp load ./mysession.yaml
# or
tmuxp load my-session
```

If load from `.tmuxp.yaml` or `.tmuxp.json` in project
```bash
tmuxp load path/to/my/project/
```

Load multiple session
```bash
tmuxp load session1 session2
```

### Freeze a session to a config
```bash
tmuxp freeze session-name
```
