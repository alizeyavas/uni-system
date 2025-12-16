function calculateClassAverage(students, courseId) {
  const { total, count } = students.reduce(
    (acc, student) => {
      const course = student.courses.find((c) => c.courseId === courseId);
      if (course) {
        acc.total += course.grade;
        acc.count += 1;
      }
      return acc;
    },
    { total: 0, count: 0 }
  );

  if (count === 0) {
    return 0;
  }

  return total / count;
}

function findTopStudent(students) {
  if (students.length === 0) {
    return null;
  }

  return students.reduce((best, current) => {
    const bestAvg = best.getAverage();
    const currentAvg = current.getAverage();
    return currentAvg > bestAvg ? current : best;
  });
}

function filterStudents(students, criteriaFn) {
  return students.filter((student) => criteriaFn(student));
}

module.exports = {
  calculateClassAverage,
  findTopStudent,
  filterStudents,
};
