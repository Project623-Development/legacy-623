// Run from repository root: node tests/smart-import.test.cjs
const fs=require('node:fs');
const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const a=html.indexOf('function parseWorkoutText(');
const b=html.indexOf("$('previewImport').onclick=",a);
assert.ok(a>=0&&b>a,'Parser is present');
const parse=new Function(html.slice(a,b)+';return parseWorkoutText')();
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(script);
const fixtures=[
  [
    "Lat Pulldown: 100 lb x 15, 115 lb x 12, 130 lb x 8",
    [
      [
        "Lat Pulldown",
        3,
        [
          15,
          12,
          8
        ],
        [
          "100 LB",
          "115 LB",
          "130 LB"
        ]
      ]
    ],
    0
  ],
  [
    "Hammer Curl: 3x12",
    [
      [
        "Hammer Curl",
        3,
        12,
        ""
      ]
    ],
    0
  ],
  [
    "Chest & Triceps\nBench Press — 3 sets of 12 reps @ 95 lbs\nRest: 60 sec\nCable Fly 3x10 @ 25",
    [
      [
        "Bench Press",
        3,
        12,
        "95 LB"
      ],
      [
        "Cable Fly",
        3,
        10,
        "25 LB"
      ]
    ],
    0
  ],
  [
    "Bench press\nWeight: 45 lb\nSets: 3\nReps: 10",
    [
      [
        "Bench press",
        3,
        10,
        "45 LB"
      ]
    ],
    0
  ],
  [
    "Exercise | Weight | Sets | Reps\nBench Press | 90 | 3 | 12\nLat Pulldown | 110 | 4 | 10",
    [
      [
        "Bench Press",
        3,
        12,
        "90 LB"
      ],
      [
        "Lat Pulldown",
        4,
        10,
        "110 LB"
      ]
    ],
    0
  ],
  [
    "Exercise Sets Reps Weight\nBench Press 3 10 95 lb",
    [
      [
        "Bench Press",
        3,
        10,
        "95 LB"
      ]
    ],
    0
  ],
  [
    "Dumbbell Row 50 lb 3x12\nReverse Crunch: 3x15",
    [
      [
        "Dumbbell Row",
        3,
        12,
        "50 LB"
      ],
      [
        "Reverse Crunch",
        3,
        15,
        ""
      ]
    ],
    0
  ],
  [
    "Leg Press: Weight 180 lb, Sets 3, Reps 15",
    [
      [
        "Leg Press",
        3,
        15,
        "180 LB"
      ]
    ],
    0
  ],
  [
    "Push-ups: 3 sets, 12 reps, bodyweight",
    [
      [
        "Push-ups",
        3,
        12,
        "Bodyweight"
      ]
    ],
    0
  ],
  [
    "Squat 3×8 @ 50 kg",
    [
      [
        "Squat",
        3,
        8,
        "110.2 LB"
      ]
    ],
    0
  ],
  [
    "Bench Press: 12/10/8\n12:30 PM\nWorkout",
    [
      [
        "Bench Press",
        3,
        [
          12,
          10,
          8
        ],
        ""
      ]
    ],
    0
  ],
  [
    "Bench Press: Weight 90 lb\nSets: 3\nReps: 10",
    [
      [
        "Bench Press",
        3,
        10,
        "90 LB"
      ]
    ],
    0
  ],
  [
    "Bench Press: 100 lb x 10",
    [
      [
        "Bench Press",
        1,
        10,
        "100 LB"
      ]
    ],
    0
  ],
  [
    "Workout\nStay hydrated!\nBench Press 4 sets\nNotes: rest\n10 reps",
    [
      [
        "Bench Press",
        4,
        10,
        ""
      ]
    ],
    0
  ],
  [
    "Bench Press 3x10\nWeight: 95 lbs",
    [
      [
        "Bench Press",
        3,
        10,
        "95 LB"
      ]
    ],
    0
  ],
  [
    "45-degree Leg Press: 3x10",
    [
      [
        "45-degree Leg Press",
        3,
        10,
        ""
      ]
    ],
    0
  ],
  [
    "Exercise Weight (LB) Sets Reps\nBench Press 95 3 10",
    [
      [
        "Bench Press",
        3,
        10,
        "95 LB"
      ]
    ],
    0
  ],
  [
    "Workout\nRest: 30 seconds\n1. Cable Row - 3x10 55 lbs",
    [
      [
        "Cable Row",
        3,
        10,
        "55 LB"
      ]
    ],
    0
  ],
  [
    "Exercise | Weight | Sets | Reps\nPush Ups | BW | 3 | 15",
    [
      [
        "Push Ups",
        3,
        15,
        "Bodyweight"
      ]
    ],
    0
  ],
  [
    "Bench Press: Weight 95 lb\nGym Session\nSquat: 3x8",
    [
      [
        "Squat",
        3,
        8,
        ""
      ]
    ],
    1
  ],
  [
    "Squat 0x10\nBench Press 3x0",
    [],
    2
  ],
  [
    "Lat Pulldown: 90 x 12, 100 x 10",
    [
      [
        "Lat Pulldown",
        2,
        [
          12,
          10
        ],
        [
          "90 LB",
          "100 LB"
        ]
      ]
    ],
    0
  ],
  [
    "Workout\nRest: 60 seconds\n9:41 AM\nStay hydrated!",
    [],
    0
  ],
  [
    "Bench Press Sets 3 Reps 10",
    [
      [
        "Bench Press",
        3,
        10,
        ""
      ]
    ],
    0
  ],
  [
    "Exercise | Sets | Reps | Weight | Rest | Notes\nBench Press | 3 | 10 | 95 lb | 60 sec | slow",
    [
      [
        "Bench Press",
        3,
        10,
        "95 LB"
      ]
    ],
    0
  ],
  [
    "Exercise | Weight | Sets | Reps\nPush-ups |  | 3 | 10",
    [
      [
        "Push-ups",
        3,
        10,
        ""
      ]
    ],
    0
  ],
  [
    "Exercise\tWeight\tSets\tReps\tTempo\nCable Row\t70\t4\t12\t3-1-1",
    [
      [
        "Cable Row",
        4,
        12,
        "70 LB"
      ]
    ],
    0
  ]
];
for(const [input,expected,warnings] of fixtures){
 const result=parse(input);
 assert.equal(result.invalid.length,warnings,input+' warning count');
 assert.equal(result.items.length,expected.length,input+' exercise count');
 expected.forEach(([name,count,reps,load],i)=>{
 const item=result.items[i];
 assert.equal(item.name,name,input);
 assert.equal(item.done,false,input);
 assert.equal(item.setDetails.length,count,input);
 item.setDetails.forEach((set,j)=>{
 assert.equal(set.reps,Array.isArray(reps)?reps[j]:reps,input);
 assert.equal(set.load,Array.isArray(load)?load[j]:load,input);
 assert.equal(set.done,false,input);
 });
 });
}
console.log(fixtures.length+' smart import fixture tests passed; inline JavaScript syntax valid.');
