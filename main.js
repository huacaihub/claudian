'use strict';

const obsidian = require('obsidian');

module.exports = class ClaudianPlugin extends obsidian.Plugin {
  async onload() {
    console.log('loading claudian plugin');
    
    // Add a command
    this.addCommand({
      id: 'claudian-open',
      name: 'Open Claudian',
      callback: () => {
        console.log('claudian command executed');
      }
    });

    // Add a ribbon icon
    this.addRibbonIcon('dice', 'Activate claudian', () => {
      console.log('claudian ribbon icon clicked');
    });

    // Add settings tab
    this.addSettingTab(new ClaudianSettingTab(this.app, this));
  }

  onunload() {
    console.log('unloading claudian plugin');
  }
};

class ClaudianSettingTab extends obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    let { containerEl } = this;
    containerEl.empty();
    containerEl.createEl('h2', { text: 'Claudian Settings' });
    
    new obsidian.Setting(containerEl)
      .setName('Example setting')
      .setDesc('This is an example setting')
      .addText(text => text
        .setPlaceholder('Enter your setting')
        .onChange(async (value) => {
          console.log('Setting changed to: ' + value);
        }));
  }
}
