class CommandState {
  open = $state(false);
  toast = $state<string | null>(null);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  openPalette() {
    this.open = true;
  }

  closePalette() {
    this.open = false;
  }

  togglePalette() {
    this.open = !this.open;
  }

  notify(message: string) {
    this.toast = message;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toast = null;
    }, 2400);
  }
}

export const command = new CommandState();
