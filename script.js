// step 1

function getAverage(scoresArr) {
  let sum = 0

  for (let i = 0; i < scoresArr.length; i++) {
    sum += scoresArr[i]
  }

  let average = sum / scoresArr.length
  return average
}

// console.log(getAverage([92, 88, 12, 77, 57, 100, 67, 38, 97, 89]))

function getGrade(studentScore) {
  if (studentScore === 100) {
    return 'A+'
  } else if (studentScore >= 90) {
    return 'A'
  } else if (studentScore >= 80) {
    return 'B'
  } else if (studentScore >= 70) {
    return 'C'
  } else if (studentScore >= 60) {
    return 'D'
  } else {
    return 'F'
  }
}

// console.log(getGrade(100));
// console.log(getGrade(90));
// console.log(getGrade(80));
// console.log(getGrade(70));
// console.log(getGrade(60));
// console.log(getGrade(50));

function hasPassingGrade(studentScore) {
  if (getGrade(studentScore) === 'F') {
    return false
  } else {
    return true
  }
}

// console.log(hasPassingGrade(91))
// console.log(hasPassingGrade(50))
// console.log(hasPassingGrade(70))

function studentMsg(scoresArr, studentScore) {
  let average = getAverage(scoresArr)
  let grade = getGrade(studentScore)
  let passed = hasPassingGrade(studentScore)

  if (passed) {
    return `Class average: ${average}. Your grade: ${grade}. You passed the course.`
  } else {
    return `Class average: ${average}. Your grade: ${grade}. You failed the course.`
  }
}

console.log(studentMsg([92, 88, 12, 77, 57, 100, 67, 38, 97, 89], 37))
console.log(studentMsg([56, 23, 89, 42, 75, 11, 68, 34, 91, 19], 100))
console.log(studentMsg([12, 22, 32, 42, 52, 62, 72, 92], 85))
console.log(studentMsg([15, 25, 35, 45, 55, 60, 70, 60], 75))
