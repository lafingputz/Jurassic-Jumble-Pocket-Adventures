// Level definitions contain course data only; runtime state lives in engine modules.
// Introductory courses and authored adventure levels.
export const levels=[
  {
    "id": "1-1",
    "name": "Fernleaf Trail",
    "spawn": {
      "x": -5,
      "y": 0
    },
    "bounds": {
      "minX": -8,
      "maxX": 46
    },
    "platforms": [
      {
        "x": 0,
        "w": 18,
        "top": 0
      },
      {
        "x": 18,
        "w": 18,
        "top": 0
      },
      {
        "x": 38,
        "w": 17,
        "top": 0
      },
      {
        "x": 5,
        "w": 3.4,
        "top": 1.55
      },
      {
        "x": 10,
        "w": 3.6,
        "top": 2.7
      },
      {
        "x": 15,
        "w": 3.5,
        "top": 1.55
      },
      {
        "x": 23,
        "w": 4,
        "top": 1.6
      },
      {
        "x": 29,
        "w": 3,
        "top": 1.1
      },
      {
        "x": 38,
        "w": 4,
        "top": 1.6
      }
    ],
    "gems": [
      [
        -3,
        0
      ],
      [
        -1,
        0
      ],
      [
        1,
        0
      ],
      [
        5,
        1.55
      ],
      [
        10,
        2.7
      ],
      [
        15,
        1.55
      ],
      [
        18,
        0
      ],
      [
        23,
        1.6
      ],
      [
        29,
        1.1
      ],
      [
        38,
        1.6
      ],
      [
        42,
        0
      ],
      [
        45,
        0
      ]
    ],
    "breakables": [
      {
        "type": "crate",
        "x": 3,
        "y": 0,
        "hp": 1,
        "reward": 3
      },
      {
        "type": "pot",
        "x": 8,
        "y": 0,
        "hp": 1,
        "reward": 2
      },
      {
        "type": "rock",
        "x": 13,
        "y": 0,
        "hp": 2,
        "reward": 4
      },
      {
        "type": "crate",
        "x": 20,
        "y": 0,
        "hp": 1,
        "reward": 3
      },
      {
        "type": "pot",
        "x": 25,
        "y": 0,
        "hp": 1,
        "reward": 2
      },
      {
        "type": "rock",
        "x": 42,
        "y": 0,
        "hp": 2,
        "reward": 4
      }
    ],
    "enemies": [
      {
        "x": 17,
        "y": 0,
        "minX": 15.5,
        "maxX": 19.2,
        "facing": 1,
        "hp": 1,
        "reward": 3
      },
      {
        "x": 34,
        "y": 0,
        "minX": 32,
        "maxX": 36.8,
        "facing": -1,
        "hp": 1,
        "reward": 3
      }
    ],
    "eggs": [
      {
        "x": 5,
        "y": 1.55
      },
      {
        "x": 10,
        "y": 2.7
      },
      {
        "x": 38,
        "y": 1.6
      }
    ],
    "friends": [
      {
        "x": 11,
        "y": 0,
        "color": 7913440
      },
      {
        "x": 44,
        "y": 0,
        "color": 15180363
      }
    ],
    "checkpoints": [
      {
        "x": 26,
        "y": 0
      },
      {
        "x": 31.5,
        "y": 0
      }
    ],
    "exit": {
      "x": 46,
      "y": 0
    },
    "rewardLanes": [
      {
        "minX": -8,
        "maxX": 26.7
      },
      {
        "minX": 29.8,
        "maxX": 46
      }
    ],
    "seed": 42
  },
  {
    "id": "1-2",
    "name": "Mossy Crossing",
    "spawn": {
      "x": -4,
      "y": 0
    },
    "bounds": {
      "minX": -7,
      "maxX": 37
    },
    "platforms": [
      {
        "x": 5,
        "w": 26,
        "top": 0
      },
      {
        "x": 30,
        "w": 18,
        "top": 0
      },
      {
        "x": 2,
        "w": 3.8,
        "top": 1.25
      },
      {
        "x": 7,
        "w": 3.8,
        "top": 2.35
      },
      {
        "x": 12,
        "w": 4,
        "top": 1.25
      },
      {
        "x": 19.5,
        "w": 2.6,
        "top": 1.05
      },
      {
        "x": 27,
        "w": 4.5,
        "top": 1.35
      },
      {
        "x": 32,
        "w": 4,
        "top": 2.45
      }
    ],
    "gems": [
      [
        -2,
        0
      ],
      [
        2,
        1.25
      ],
      [
        7,
        2.35
      ],
      [
        12,
        1.25
      ],
      [
        16,
        0
      ],
      [
        19.5,
        1.05
      ],
      [
        27,
        1.35
      ],
      [
        32,
        2.45
      ],
      [
        36,
        0
      ]
    ],
    "breakables": [
      {
        "type": "crate",
        "x": 0,
        "y": 0,
        "hp": 1,
        "reward": 3
      },
      {
        "type": "pot",
        "x": 10,
        "y": 0,
        "hp": 1,
        "reward": 2
      },
      {
        "type": "rock",
        "x": 29,
        "y": 0,
        "hp": 2,
        "reward": 4
      }
    ],
    "enemies": [
      {
        "x": 24,
        "y": 0,
        "minX": 22.5,
        "maxX": 25.8,
        "facing": 1,
        "hp": 1,
        "reward": 3
      }
    ],
    "eggs": [
      {
        "x": 7,
        "y": 2.35
      },
      {
        "x": 32,
        "y": 2.45
      }
    ],
    "friends": [
      {
        "x": 34.5,
        "y": 0,
        "color": 7913440
      }
    ],
    "checkpoints": [
      {
        "x": 22,
        "y": 0
      }
    ],
    "exit": {
      "x": 37,
      "y": 0
    },
    "rewardLanes": [
      {
        "minX": -7,
        "maxX": 17.7
      },
      {
        "minX": 21.3,
        "maxX": 37
      }
    ],
    "seed": 97
  },
  {
    "id": "1-3",
    "name": "Ancient Fern Ruins",
    "spawn": {
      "x": -5,
      "y": 0
    },
    "bounds": {
      "minX": -8,
      "maxX": 106
    },
    "platforms": [
      {
        "x": 7,
        "w": 30,
        "top": 0
      },
      {
        "x": 38.5,
        "w": 25,
        "top": 0
      },
      {
        "x": 68,
        "w": 24,
        "top": 0
      },
      {
        "x": 95.5,
        "w": 21,
        "top": 0
      },
      {
        "x": 5,
        "w": 4,
        "top": 1.3
      },
      {
        "x": 9.5,
        "w": 4,
        "top": 2.45
      },
      {
        "x": 14,
        "w": 3.6,
        "top": 1.3
      },
      {
        "x": 24,
        "w": 2.3,
        "top": 0.8
      },
      {
        "x": 30,
        "w": 4,
        "top": 1.4
      },
      {
        "x": 34.5,
        "w": 4,
        "top": 2.55
      },
      {
        "x": 40,
        "w": 4,
        "top": 1.35
      },
      {
        "x": 53.5,
        "w": 2.5,
        "top": 1
      },
      {
        "x": 60,
        "w": 4,
        "top": 1.4
      },
      {
        "x": 64.5,
        "w": 4,
        "top": 2.6
      },
      {
        "x": 70,
        "w": 3.8,
        "top": 1.3
      },
      {
        "x": 82.5,
        "w": 2.5,
        "top": 0.8
      },
      {
        "x": 89,
        "w": 4,
        "top": 1.35
      },
      {
        "x": 93.5,
        "w": 4,
        "top": 2.55
      },
      {
        "x": 99,
        "w": 3.8,
        "top": 1.3
      }
    ],
    "gems": [
      [
        -5,
        0
      ],
      [
        -2,
        0
      ],
      [
        5,
        1.3
      ],
      [
        9.5,
        2.45
      ],
      [
        14,
        1.3
      ],
      [
        16,
        0
      ],
      [
        21,
        0
      ],
      [
        24,
        0.8
      ],
      [
        27,
        0
      ],
      [
        30,
        1.4
      ],
      [
        34.5,
        2.55
      ],
      [
        40,
        1.35
      ],
      [
        44,
        0
      ],
      [
        50,
        0
      ],
      [
        53.5,
        1
      ],
      [
        57,
        0
      ],
      [
        60,
        1.4
      ],
      [
        64.5,
        2.6
      ],
      [
        70,
        1.3
      ],
      [
        75,
        0
      ],
      [
        79,
        0
      ],
      [
        82.5,
        0.8
      ],
      [
        86,
        0
      ],
      [
        89,
        1.35
      ],
      [
        93.5,
        2.55
      ],
      [
        99,
        1.3
      ],
      [
        104,
        0
      ]
    ],
    "breakables": [
      {
        "type": "crate",
        "x": 1,
        "y": 0,
        "hp": 1,
        "reward": 3
      },
      {
        "type": "pot",
        "x": 11,
        "y": 0,
        "hp": 1,
        "reward": 2
      },
      {
        "type": "rock",
        "x": 29,
        "y": 0,
        "hp": 2,
        "reward": 4
      },
      {
        "type": "crate",
        "x": 43,
        "y": 0,
        "hp": 1,
        "reward": 3
      },
      {
        "type": "pot",
        "x": 58,
        "y": 0,
        "hp": 1,
        "reward": 2
      },
      {
        "type": "rock",
        "x": 70,
        "y": 0,
        "hp": 2,
        "reward": 4
      },
      {
        "type": "crate",
        "x": 87,
        "y": 0,
        "hp": 1,
        "reward": 3
      },
      {
        "type": "pot",
        "x": 100,
        "y": 0,
        "hp": 1,
        "reward": 2
      }
    ],
    "enemies": [
      {
        "x": 14,
        "y": 0,
        "minX": 12.5,
        "maxX": 16.5,
        "facing": 1,
        "hp": 1,
        "reward": 3
      },
      {
        "x": 38,
        "y": 0,
        "minX": 36.5,
        "maxX": 41,
        "facing": -1,
        "hp": 1,
        "reward": 3
      },
      {
        "x": 66,
        "y": 0,
        "minX": 63,
        "maxX": 68,
        "facing": 1,
        "hp": 1,
        "reward": 3
      },
      {
        "x": 96,
        "y": 0,
        "minX": 94,
        "maxX": 98,
        "facing": -1,
        "hp": 1,
        "reward": 3
      }
    ],
    "eggs": [
      {
        "x": 9.5,
        "y": 2.45
      },
      {
        "x": 34.5,
        "y": 2.55
      },
      {
        "x": 64.5,
        "y": 2.6
      },
      {
        "x": 93.5,
        "y": 2.55
      }
    ],
    "friends": [
      {
        "x": 17.5,
        "y": 0,
        "color": 7913440
      },
      {
        "x": 45,
        "y": 0,
        "color": 15180363
      },
      {
        "x": 73.5,
        "y": 0,
        "color": 10410873
      },
      {
        "x": 102,
        "y": 0,
        "color": 14332399
      }
    ],
    "checkpoints": [
      {
        "x": 20,
        "y": 0
      },
      {
        "x": 49,
        "y": 0
      },
      {
        "x": 78,
        "y": 0
      }
    ],
    "exit": {
      "x": 106,
      "y": 0
    },
    "rewardLanes": [
      {
        "minX": -8,
        "maxX": 21.7
      },
      {
        "minX": 26.3,
        "maxX": 50.7
      },
      {
        "minX": 56.3,
        "maxX": 79.7
      },
      {
        "minX": 85.3,
        "maxX": 106
      }
    ],
    "seed": 183,
    "theme": "ruins",
    "zones": [
      {
        "x": -8,
        "name": "Forest Entrance"
      },
      {
        "x": 22,
        "name": "River Crossings"
      },
      {
        "x": 56,
        "name": "Ancient Ruins"
      },
      {
        "x": 85,
        "name": "Final Clearing"
      }
    ],
    "water": [
      {
        "x": 24,
        "w": 4
      },
      {
        "x": 53.5,
        "w": 5
      },
      {
        "x": 82.5,
        "w": 5
      }
    ]
  },
  {
    "id": "1-4",
    "name": "Crystal Hollow",
    "spawn": {
      "x": -5,
      "y": 0
    },
    "bounds": {
      "minX": -8,
      "maxX": 76
    },
    "platforms": [
      {
        "x": 5,
        "w": 26,
        "top": 0
      },
      {
        "x": 33.5,
        "w": 21,
        "top": 0
      },
      {
        "x": 62.5,
        "w": 27,
        "top": 0
      },
      {
        "x": 4,
        "w": 4,
        "top": 1.2
      },
      {
        "x": 8.5,
        "w": 4,
        "top": 2.35
      },
      {
        "x": 13,
        "w": 3.6,
        "top": 1.2
      },
      {
        "x": 20.5,
        "w": 2.8,
        "top": 0.8
      },
      {
        "x": 29,
        "w": 4,
        "top": 1.4
      },
      {
        "x": 33.5,
        "w": 4,
        "top": 2.55
      },
      {
        "x": 38,
        "w": 3.6,
        "top": 1.3
      },
      {
        "x": 46.5,
        "w": 2.8,
        "top": 0.8
      },
      {
        "x": 55,
        "w": 4,
        "top": 1.35
      },
      {
        "x": 59.5,
        "w": 4,
        "top": 2.5
      },
      {
        "x": 64,
        "w": 3.6,
        "top": 1.3
      }
    ],
    "gems": [
      [
        -3,
        0
      ],
      [
        1,
        0
      ],
      [
        4,
        1.2
      ],
      [
        8.5,
        2.35
      ],
      [
        13,
        1.2
      ],
      [
        16,
        0
      ],
      [
        20.5,
        0.8
      ],
      [
        24,
        0
      ],
      [
        29,
        1.4
      ],
      [
        33.5,
        2.55
      ],
      [
        38,
        1.3
      ],
      [
        42,
        0
      ],
      [
        46.5,
        0.8
      ],
      [
        50,
        0
      ],
      [
        55,
        1.35
      ],
      [
        59.5,
        2.5
      ],
      [
        64,
        1.3
      ],
      [
        70,
        0
      ],
      [
        75,
        0
      ]
    ],
    "breakables": [
      {
        "type": "crate",
        "x": 0,
        "y": 0,
        "hp": 1,
        "reward": 3
      },
      {
        "type": "rock",
        "x": 9,
        "y": 0,
        "hp": 2,
        "reward": 4
      },
      {
        "type": "pot",
        "x": 26,
        "y": 0,
        "hp": 1,
        "reward": 2
      },
      {
        "type": "rock",
        "x": 40,
        "y": 0,
        "hp": 2,
        "reward": 4
      },
      {
        "type": "crate",
        "x": 52,
        "y": 0,
        "hp": 1,
        "reward": 3
      },
      {
        "type": "rock",
        "x": 73,
        "y": 0,
        "hp": 2,
        "reward": 4
      }
    ],
    "enemies": [
      {
        "x": 11,
        "y": 0,
        "minX": 10,
        "maxX": 13,
        "facing": 1,
        "hp": 1,
        "reward": 3
      },
      {
        "x": 36,
        "y": 0,
        "minX": 35,
        "maxX": 39,
        "facing": -1,
        "hp": 1,
        "reward": 3
      },
      {
        "x": 67,
        "y": 0,
        "minX": 66,
        "maxX": 69,
        "facing": 1,
        "hp": 1,
        "reward": 3
      }
    ],
    "eggs": [
      {
        "x": 8.5,
        "y": 2.35
      },
      {
        "x": 33.5,
        "y": 2.55
      },
      {
        "x": 59.5,
        "y": 2.5
      }
    ],
    "friends": [
      {
        "x": 17,
        "y": 0,
        "color": 10212336
      },
      {
        "x": 41,
        "y": 0,
        "color": 14790132
      },
      {
        "x": 74,
        "y": 0,
        "color": 16043386
      }
    ],
    "checkpoints": [
      {
        "x": 16,
        "y": 0
      },
      {
        "x": 42,
        "y": 0
      },
      {
        "x": 71,
        "y": 0
      }
    ],
    "exit": {
      "x": 76,
      "y": 0
    },
    "rewardLanes": [
      {
        "minX": -8,
        "maxX": 17.8
      },
      {
        "minX": 23.2,
        "maxX": 43.8
      },
      {
        "minX": 49.2,
        "maxX": 76
      }
    ],
    "seed": 247,
    "theme": "crystal",
    "zones": [
      {
        "x": -8,
        "name": "Crystal Entrance"
      },
      {
        "x": 23,
        "name": "Luminous Pools"
      },
      {
        "x": 49,
        "name": "Hidden Grotto"
      }
    ],
    "water": [
      {
        "x": 20.5,
        "w": 5
      },
      {
        "x": 46.5,
        "w": 5
      }
    ],
    "description": "Discover glowing crystals, cross underground pools and rescue every friend."
  },
  {
    "id": "1-5",
    "name": "Canopy Heights",
    "spawn": {
      "x": -5,
      "y": 0
    },
    "bounds": {
      "minX": -8,
      "maxX": 99
    },
    "platforms": [
      {
        "x": 6,
        "w": 28,
        "top": 0
      },
      {
        "x": 35.5,
        "w": 21,
        "top": 0
      },
      {
        "x": 61.5,
        "w": 21,
        "top": 0
      },
      {
        "x": 88.5,
        "w": 23,
        "top": 0
      },
      {
        "x": 4,
        "w": 3.8,
        "top": 1.4
      },
      {
        "x": 8.5,
        "w": 3.6,
        "top": 2.65
      },
      {
        "x": 13,
        "w": 3.6,
        "top": 1.35
      },
      {
        "x": 22.5,
        "w": 2.5,
        "top": 1
      },
      {
        "x": 31,
        "w": 3.8,
        "top": 1.4
      },
      {
        "x": 35.5,
        "w": 3.6,
        "top": 2.65
      },
      {
        "x": 40,
        "w": 3.6,
        "top": 1.35
      },
      {
        "x": 48.5,
        "w": 2.5,
        "top": 0.9
      },
      {
        "x": 57,
        "w": 3.8,
        "top": 1.4
      },
      {
        "x": 61.5,
        "w": 3.6,
        "top": 2.65
      },
      {
        "x": 66,
        "w": 3.6,
        "top": 1.35
      },
      {
        "x": 74.5,
        "w": 2.5,
        "top": 1.05
      },
      {
        "x": 83,
        "w": 3.8,
        "top": 1.4
      },
      {
        "x": 87.5,
        "w": 3.6,
        "top": 2.65
      },
      {
        "x": 92,
        "w": 3.6,
        "top": 1.35
      }
    ],
    "gems": [
      [
        -3,
        0
      ],
      [
        1,
        0
      ],
      [
        4,
        1.4
      ],
      [
        8.5,
        2.65
      ],
      [
        13,
        1.35
      ],
      [
        18,
        0
      ],
      [
        22.5,
        1
      ],
      [
        26,
        0
      ],
      [
        31,
        1.4
      ],
      [
        35.5,
        2.65
      ],
      [
        40,
        1.35
      ],
      [
        44,
        0
      ],
      [
        48.5,
        0.9
      ],
      [
        52,
        0
      ],
      [
        57,
        1.4
      ],
      [
        61.5,
        2.65
      ],
      [
        66,
        1.35
      ],
      [
        70,
        0
      ],
      [
        74.5,
        1.05
      ],
      [
        78,
        0
      ],
      [
        83,
        1.4
      ],
      [
        87.5,
        2.65
      ],
      [
        92,
        1.35
      ],
      [
        95,
        0
      ]
    ],
    "breakables": [
      {
        "type": "crate",
        "x": 0,
        "y": 0,
        "hp": 1,
        "reward": 3
      },
      {
        "type": "pot",
        "x": 10,
        "y": 0,
        "hp": 1,
        "reward": 2
      },
      {
        "type": "rock",
        "x": 28,
        "y": 0,
        "hp": 2,
        "reward": 4
      },
      {
        "type": "crate",
        "x": 42,
        "y": 0,
        "hp": 1,
        "reward": 3
      },
      {
        "type": "pot",
        "x": 54,
        "y": 0,
        "hp": 1,
        "reward": 2
      },
      {
        "type": "rock",
        "x": 68,
        "y": 0,
        "hp": 2,
        "reward": 4
      },
      {
        "type": "crate",
        "x": 80,
        "y": 0,
        "hp": 1,
        "reward": 3
      },
      {
        "type": "rock",
        "x": 94,
        "y": 0,
        "hp": 2,
        "reward": 4
      }
    ],
    "enemies": [
      {
        "x": 15,
        "y": 0,
        "minX": 14,
        "maxX": 16,
        "facing": 1,
        "hp": 1,
        "reward": 3
      },
      {
        "x": 37,
        "y": 0,
        "minX": 36,
        "maxX": 39,
        "facing": -1,
        "hp": 1,
        "reward": 3
      },
      {
        "x": 63,
        "y": 0,
        "minX": 62,
        "maxX": 65,
        "facing": 1,
        "hp": 1,
        "reward": 3
      },
      {
        "x": 90,
        "y": 0,
        "minX": 89,
        "maxX": 92,
        "facing": -1,
        "hp": 1,
        "reward": 3
      }
    ],
    "eggs": [
      {
        "x": 8.5,
        "y": 2.65
      },
      {
        "x": 35.5,
        "y": 2.65
      },
      {
        "x": 61.5,
        "y": 2.65
      },
      {
        "x": 87.5,
        "y": 2.65
      }
    ],
    "friends": [
      {
        "x": 19,
        "y": 0,
        "color": 8636904
      },
      {
        "x": 45,
        "y": 0,
        "color": 15246443
      },
      {
        "x": 69,
        "y": 0,
        "color": 11918211
      },
      {
        "x": 95,
        "y": 0,
        "color": 14329064
      }
    ],
    "checkpoints": [
      {
        "x": 18,
        "y": 0
      },
      {
        "x": 44,
        "y": 0
      },
      {
        "x": 70,
        "y": 0
      }
    ],
    "exit": {
      "x": 99,
      "y": 0
    },
    "rewardLanes": [
      {
        "minX": -8,
        "maxX": 19.8
      },
      {
        "minX": 25.2,
        "maxX": 45.8
      },
      {
        "minX": 51.2,
        "maxX": 71.8
      },
      {
        "minX": 77.2,
        "maxX": 96
      }
    ],
    "seed": 319,
    "theme": "canopy",
    "zones": [
      {
        "x": -8,
        "name": "Golden Grove"
      },
      {
        "x": 25,
        "name": "Treetop Trail"
      },
      {
        "x": 51,
        "name": "High Canopy"
      },
      {
        "x": 77,
        "name": "Sunset Clearing"
      }
    ],
    "water": [
      {
        "x": 22.5,
        "w": 5
      },
      {
        "x": 48.5,
        "w": 5
      },
      {
        "x": 74.5,
        "w": 5
      }
    ],
    "description": "Climb the canopy, cross narrow stepping platforms and reach the sunset clearing."
  }
];
export const defaultLevel=levels[0];
export function getLevel(id){return levels.find(l=>l.id===id)||defaultLevel;}
export function countRewards(specs){return specs.reduce((n,s)=>n+s.reward,0);}
export function levelTotals(level){
  return {amber:level.gems.length+countRewards(level.breakables)+countRewards(level.enemies),eggs:level.eggs.length,friends:level.friends.length};
}
export function rewardLane(level,x){return level.rewardLanes.find(l=>x>=l.minX&&x<=l.maxX)||level.bounds;}
