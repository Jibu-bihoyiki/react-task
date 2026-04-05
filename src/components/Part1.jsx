
import { useEffect } from "react";

export default function Part1() {
  useEffect(() => {
    const studentName = "Alice";
    const courseName = "Frontend Development";
    const year = 2026;

    console.log(`Welcome ${studentName} to the ${courseName} course.`);
  }, []);

  return (
    <div>
      <h2>Part 1: Check the console for the welcome message</h2>
    </div>
  );
}