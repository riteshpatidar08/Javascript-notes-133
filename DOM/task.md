Using DOM selection methods, write JavaScript to:
Select all elements with class student.
For each student, read their name (text before the span) and grade (from .grade).
Calculate the average grade of all students.
Find the name of the student with the highest grade.
Display the result inside #output like: "Average: 80.5, Top student: Bob".

<ul id="student-list">
  <li class="student">Alice <span class="grade">85</span></li>
  <li class="student">Bob <span class="grade">92</span></li>
  <li class="student">Charlie <span class="grade">67</span></li>
  <li class="student">Diana <span class="grade">78</span></li>
</ul>
<p id="output"></p>
<!-- 
grade > topGrade 
topGrade = grade  -->

<!-- } -->