// Level definitions contain course data only; runtime state lives in engine modules.
// Placeholder courses for validating the shared engine before adding the world map.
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
        "x": 21.5,
        "y": 0
      },
      {
        "x": 30.8,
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
  }
];
export const defaultLevel=levels[0];
export function getLevel(id){return levels.find(l=>l.id===id)||defaultLevel;}
export function countRewards(specs){return specs.reduce((n,s)=>n+s.reward,0);}
export function levelTotals(level){
  return {amber:level.gems.length+countRewards(level.breakables)+countRewards(level.enemies),eggs:level.eggs.length,friends:level.friends.length};
}
export function rewardLane(level,x){return level.rewardLanes.find(l=>x>=l.minX&&x<=l.maxX)||level.bounds;}
