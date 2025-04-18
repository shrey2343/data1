<<<<<<< Updated upstream
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Scanner;

class Movie {
    private String title;
    private int releaseYear;
    private double rating;

    public Movie() {}

    public Movie(String title, int releaseYear, double rating) {
        this.title = title;
        this.releaseYear = releaseYear;
        this.rating = rating;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public int getReleaseYear() {
        return releaseYear;
    }

    public void setReleaseYear(int releaseYear) {
        this.releaseYear = releaseYear;
    }

    public double getRating() {
        return rating;
    }

    public void setRating(double rating) {
        this.rating = rating;
    }

    @Override
    public String toString() {
        return String.format("Title: %s, Release Year: %d, Rating: %.2f", title, releaseYear, rating);
    }
}

class MovieComparator implements Comparator<Movie> {
    @Override
    public int compare(Movie movie1, Movie movie2) {
        return Double.compare(movie1.getRating(), movie2.getRating());
    }
}

public class P6 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("Enter the number of movies: ");
        int numMovies = scanner.nextInt();
        scanner.nextLine(); // Consume newline left-over

        ArrayList<Movie> movies = new ArrayList<>();

        for (int i = 0; i < numMovies; i++) {
            System.out.println("Enter details of movie " + (i + 1));
            System.out.println("Enter title: ");
            String title = scanner.nextLine();
            System.out.println("Enter release year: ");
            int releaseYear = scanner.nextInt();
            scanner.nextLine(); // Consume newline left-over
            System.out.println("Enter rating: ");
            double rating = scanner.nextDouble();
            scanner.nextLine(); // Consume newline left-over

            Movie movie = new Movie(title, releaseYear, rating);
            movies.add(movie);
        }

        Collections.sort(movies, new MovieComparator());

        System.out.println("\nMovies in sorted order (by rating):");
        for (Movie movie : movies) {
            System.out.println(movie.toString());
        }
    }
}
=======
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Scanner;

class Movie {
    private String title;
    private int releaseYear;
    private double rating;

    public Movie() {}

    public Movie(String title, int releaseYear, double rating) {
        this.title = title;
        this.releaseYear = releaseYear;
        this.rating = rating;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public int getReleaseYear() {
        return releaseYear;
    }

    public void setReleaseYear(int releaseYear) {
        this.releaseYear = releaseYear;
    }

    public double getRating() {
        return rating;
    }

    public void setRating(double rating) {
        this.rating = rating;
    }

    @Override
    public String toString() {
        return String.format("Title: %s, Release Year: %d, Rating: %.2f", title, releaseYear, rating);
    }
}

class MovieComparator implements Comparator<Movie> {
    @Override
    public int compare(Movie movie1, Movie movie2) {
        return Double.compare(movie1.getRating(), movie2.getRating());
    }
}

public class P6 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("Enter the number of movies: ");
        int numMovies = scanner.nextInt();
        scanner.nextLine(); // Consume newline left-over

        ArrayList<Movie> movies = new ArrayList<>();

        for (int i = 0; i < numMovies; i++) {
            System.out.println("Enter details of movie " + (i + 1));
            System.out.println("Enter title: ");
            String title = scanner.nextLine();
            System.out.println("Enter release year: ");
            int releaseYear = scanner.nextInt();
            scanner.nextLine(); // Consume newline left-over
            System.out.println("Enter rating: ");
            double rating = scanner.nextDouble();
            scanner.nextLine(); // Consume newline left-over

            Movie movie = new Movie(title, releaseYear, rating);
            movies.add(movie);
        }

        Collections.sort(movies, new MovieComparator());

        System.out.println("\nMovies in sorted order (by rating):");
        for (Movie movie : movies) {
            System.out.println(movie.toString());
        }
    }
}
>>>>>>> Stashed changes
