---
title: "Alias"
---

Chia sẻ 1 số alias có thể sẽ hữu ích

## git
```bash
alias gpo='git push origin $(git rev-parse --abbrev-ref HEAD) --no-verify'
```

## docker
```bash
alias dcp='docker-compose'
alias dlt='docker logs -f --tail 100'
```

## Other
```bash
killport() { sudo kill -9 $(sudo fuser -n tcp $1 2> /dev/null); }
```
