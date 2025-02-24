interface EvenOddChecker{
    public String check(int n);
}
class P10{
    public static void main(String[] args) {
        EvenOddChecker evenOddChecker=n->(n%2==0) ? "Even" : "Odd" ;
        System.out.println(evenOddChecker.check(11));
    }
}