export const userManualData = [
  {
    number: "01",
    title: "ABOUT THE GAME",
    summary:
      "What KTANE is and how the web interface works with the physical hardware.",
    slug: "about-game",
    cards: [
      {
        paragraphs: [
          "KTANE is a cooperative bomb-defusal party game built around a custom Arduino-powered physical device. It is an original project inspired by the genre of puzzle communication games.",
          "Two players take on distinct roles: the Operator, who sits in front of the physical bomb device, and the Expert, who holds the manual on a separate screen. They must communicate verbally to defuse the bomb before the timer expires.",
        ],
      },
      {
        sectionLabel: "HOW THE WEBSITE WORKS",
        innerCards: [
          {
            title: "Game Customization",
            description:
              "Configure time limits, strike limits, and active puzzle modules before each session.",
            icon: "settings",
          },
          {
            title: "Bomb Connection",
            description:
              "The website connects to the physical Core Module over your local WiFi network.",
            icon: "satellite-dish",
          },
          {
            title: "Expert Manual",
            description:
              "The Expert navigates the User Manual on this website for real-time defusal guidance.",
            icon: "book-open",
          },
          {
            title: "Leaderboard",
            description:
              "Successful sessions can be submitted to the leaderboard stored on the Core Module.",
            icon: "trophy",
          },
        ],
      },
    ],
  },
  {
    number: "02",
    breadcrumb: "// MANUAL / NETWORK",
    title: "CONNECTING CORE MODULE TO THE NETWORK",
    summary:
      "How to connect the Core Module to your local network via the web interface.",
    slug: "connecting-core-module",
    cards: [
      {
        paragraphs: [
          "The Core Module creates its own Wi-Fi access point. Connect a device to that AP, open the setup interface, and provide the SSID and password of the Wi-Fi network the Core Module should join.",
        ],
      },
      {
        sectionLabel: "HOW TO CONNECT",
        steps: [
          {
            number: "01",
            title: "Power on the Core Module",
            description:
              "Press the power switch on the Core Module. Wait for the status LED to turn solid yellow.",
          },
          {
            number: "02",
            title: "Wait for the Core AP",
            description:
              "The Core Module creates its own Wi-Fi access point automatically during startup.",
          },
          {
            number: "03",
            title: "Connect your device to the Core AP",
            description:
              "Open Wi-Fi settings on your phone, tablet, or computer and connect to the Core Module access point.",
          },
          {
            number: "04",
            title: "Open Network Setup",
            description:
              "In the Core Module web interface, open Game Customization and select Connect to a Network. The SSID and password form appears immediately.",
          },
          {
            number: "05",
            title: "Enter the destination network",
            description:
              "Enter the SSID, password, and security type for the Wi-Fi network the Core Module should join.",
          },
          {
            number: "06",
            title: "Apply the network configuration",
            description:
              "Select Connect Core to Wi-Fi. The Core Module will attempt to join the selected network.",
          },
          {
            number: "07",
            title: "Follow the network-mode transition",
            description:
              "The Core Module may leave setup AP mode while joining the network. If it does, reconnect your device to the same Wi-Fi network.",
          },
          {
            number: "08",
            title: "Confirm the Core Module is ready",
            description:
              "Return to the game interface after both devices are on the same network and confirm that the Core Module and puzzle modules are available.",
          },
        ],
      },
    ],
  },
  {
    number: "03",
    breadcrumb: "// MANUAL / MODULES",
    title: "CONNECTING PUZZLE MODULES TO THE CORE MODULE",
    summary:
      "How the physical puzzle modules communicate with and register to the Core Module.",
    slug: "connecting-puzzle-modules",
    cards: [
      {
        paragraphs: [
          "Puzzle modules connect physically to the Core Module via ribbon cables. Once connected, the Core Module registers each module automatically and makes it available to configure in the web interface.",
        ],
      },
      {
        sectionLabel: "HOW TO CONNECT PUZZLE MODULES",
        steps: [
          {
            number: "01",
            title: "Power on the puzzle modules",
            description:
              "Connect each puzzle module to its power source. The status LEDs will flash briefly on startup.",
          },
          {
            number: "02",
            title: "Ensure the Core Module is powered on and connected",
            description:
              "The Core Module must already be connected to the network before registering puzzle modules.",
          },
          {
            number: "03",
            title: "Connect each puzzle module to the Core Module",
            description:
              "Use the supplied ribbon cables to connect each puzzle module to an available port on the Core Module.",
          },
          {
            number: "04",
            title: "Wait for each module to be detected",
            description:
              "The Core Module will identify each connected puzzle module automatically. The status LED on each module turns green when registered.",
          },
          {
            number: "05",
            title: "Check module status on the website",
            description:
              "Open Game Customization. Each detected module will appear in the Puzzle Modules list as available.",
          },
          {
            number: "06",
            title: "Confirm all required modules are connected",
            description:
              "Before starting, make sure every module you want active is listed and toggled on in Game Customization.",
          },
        ],
      },
    ],
  },
  {
    number: "04",
    title: "STARTING THE GAME",
    summary:
      "The complete step-by-step process for launching a defusal session.",
    slug: "starting-a-game",
    cards: [
      {
        paragraphs: [
          "Follow these steps each time you want to start a defusal session. Make sure both the Core Module and puzzle modules are powered on and connected before beginning.",
        ],
      },
      {
        sectionLabel: "HOW TO START A GAME",
        steps: [
          {
            number: "01",
            title: "Select Start Game",
            description:
              "From the Home screen or the navbar, select Start Game to open Game Customization.",
          },
          {
            number: "02",
            title: "Configure game settings",
            description:
              "Set the time limit and strike limit using the sliders in the Session Parameters section.",
          },
          {
            number: "03",
            title: "Select the desired puzzle modules",
            description:
              "Toggle the puzzle modules you want active in this session. Enabled modules glow green.",
          },
          {
            number: "04",
            title: "Optionally randomize the bomb configuration",
            description:
              "Select Randomize Config to randomly enable and disable puzzle modules for an unpredictable session.",
          },
          {
            number: "05",
            title: "Optionally configure the Core Module network",
            description:
              "Use Connect to a Network if you want the Core Module online. Network setup can be skipped for a local session.",
          },
          {
            number: "06",
            title: "Review the connection mode",
            description:
              "CONNECTED uses the configured Core Module network. DISCONNECTED starts the session in local mode.",
          },
          {
            number: "07",
            title: "Select Start Game",
            description:
              "Once at least one puzzle module is active, press Start Game. A network connection is not required.",
          },
          {
            number: "08",
            title: "The Game In Progress modal will appear",
            description:
              "This confirms the game has started. The Operator should begin working on the physical bomb immediately.",
          },
          {
            number: "09",
            title: "Give Up only if you want to end the session",
            description:
              "Selecting Give Up ends the game immediately and marks the session as failed. The result cannot be submitted to the leaderboard.",
          },
        ],
      },
    ],
  },
  {
    number: "05",
    title: "CUSTOMIZING GAMEPLAY",
    summary:
      "How to configure time limits, strike limits, difficulty, and active modules.",
    slug: "customizing-gameplay",
    cards: [
      {
        paragraphs: [
          "Game Customization lets you tune the difficulty and scope of each defusal session. Set the time and strike limits, choose which puzzle modules to include, and optionally randomize the configuration for extra unpredictability.",
        ],
      },
      {
        sectionLabel: "HOW TO CUSTOMIZE A SESSION",
        steps: [
          {
            number: "01",
            title: "Open Start Game",
            description:
              "From Home or the navbar, select Start Game to open the Game Customization page.",
          },
          {
            number: "02",
            title: "Set the desired time limit",
            description:
              "Drag the Time Limit slider to set how long the Operator has to defuse the bomb. Range: 2:00 to 30:00.",
          },
          {
            number: "03",
            title: "Set the strike limit",
            description:
              "Drag the Strike Limit slider to set how many mistakes are allowed before the bomb detonates. Range: 1 to 5 strikes.",
          },
          {
            number: "04",
            title: "Select the desired difficulty settings",
            description:
              "Higher time pressure and lower strike limits create harder sessions. Adjust both sliders together to dial in difficulty.",
          },
          {
            number: "05",
            title: "Enable or disable individual puzzle modules",
            description:
              "Toggle each module card on or off. Enabled modules are highlighted in green. At least one module must be active to start.",
          },
          {
            number: "06",
            title: "Review the selected configuration",
            description:
              "Check the active module count shown next to the Puzzle Modules heading. Confirm your time and strike settings look correct.",
          },
          {
            number: "07",
            title: "Optionally select Randomize Bomb Configuration",
            description:
              "This randomly enables and disables modules for a surprise configuration. A confirmation flash confirms the change.",
          },
          {
            number: "08",
            title: "Optionally configure the Core Module network",
            description:
              "Use Connect to a Network when needed, or leave the Core Module disconnected to play in local mode.",
          },
          {
            number: "09",
            title: "Start the game when ready",
            description:
              "Once your configuration is set and at least one module is active, select Start Game. Network setup is optional.",
          },
        ],
      },
    ],
  },
];
