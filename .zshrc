source /home/nucleofusion/.config/zsh/.zshrc

# bun completions
[ -s "/home/nucleofusion/.bun/_bun" ] && source "/home/nucleofusion/.bun/_bun"

# bun
export BUN_INSTALL="$HOME/.bun"
export PATH="$BUN_INSTALL/bin:$PATH"
