const exercises = [
  { name: "Push-ups", equipment: [] },
  { name: "Dumbbell Squat", equipment: ["dumbbells"] },
  { name: "Pull-ups", equipment: ["pull-up bar"] },
  { name: "Band Rows", equipment: ["resistance band"] },
];

const myEquipment = ["dumbbells", "pull-up bar"];

for (const ex of exercises) {

  let canDo;

  if (ex.equipment.length === 0) {
    canDo = true;
  } else {
    canDo = myEquipment.includes(ex.equipment[0]);
  }

  if (canDo === true) {
    console.log(ex.name);
  }
}