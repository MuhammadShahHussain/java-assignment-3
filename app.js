import java.util.Scanner;

public class Assignment6 {
    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);

        // Task 1
        System.out.println("Task 1:");
        int num = 10;
        System.out.println("Original number: " + num);
        int result = ((num + 5) * 2) - 3;
        System.out.println("Result after operations = " + result);
        System.out.println();

        // Task 2
        System.out.println("Task 2:");
        int a = 2;
        int b = 1;
        int res = --a - --b + ++b + b--;
        System.out.println("a = " + a);
        System.out.println("b = " + b);
        System.out.println("Result = " + res);
        System.out.println();

        // Task 3
        System.out.println("Task 3:");
        System.out.print("Enter your name: ");
        String name = input.nextLine();
        System.out.println("Hello " + name + ", welcome to Java!");
        System.out.println();

        // Task 4
        System.out.println("Task 4:");
        System.out.print("Enter a number to check even or odd: ");
        int checkNum = input.nextInt();
        if (checkNum % 2 == 0) {
            System.out.println(checkNum + " is even");
        } else {
            System.out.println(checkNum + " is odd");
        }
        input.nextLine(); // consume leftover newline
        System.out.println();

        // Task 5
        System.out.println("Task 5:");
        System.out.print("Enter a number for table (default is 10): ");
        String tableInput = input.nextLine();

        int table;
        if (tableInput.isEmpty()) {
            table = 10;
        } else {
            table = Integer.parseInt(tableInput);
        }

        System.out.println("Table of " + table);
        for (int i = 1; i <= 10; i++) {
            System.out.println(table + " x " + i + " = " + (table * i));
        }
        System.out.println();

        // Task 6
        System.out.println("Task 6:");
        int totalMarks = 100;

        System.out.print("Enter marks of English: ");
        int marks1 = input.nextInt();

        System.out.print("Enter marks of Urdu: ");
        int marks2 = input.nextInt();

        System.out.print("Enter marks of Math: ");
        int marks3 = input.nextInt();

        int obtained = marks1 + marks2 + marks3;
        int total = totalMarks * 3;
        double percentage = (obtained * 100.0) / total;

        System.out.println();
        System.out.println("Subject\t\tTotal\tObtained");
        System.out.println("English\t\t" + totalMarks + "\t" + marks1);
        System.out.println("Urdu\t\t" + totalMarks + "\t" + marks2);
        System.out.println("Math\t\t" + totalMarks + "\t" + marks3);
        System.out.println("Total Marks: " + obtained + "/" + total);
        System.out.println("Percentage: " + percentage + "%");

        input.close();
    }
}
