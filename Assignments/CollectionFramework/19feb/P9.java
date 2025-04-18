<<<<<<< Updated upstream
interface MaxFinder{
    public int Findmax(int a, int b, int c);
}
class P9{
    public static void main(String[] args) {
        MaxFinder maxFinder=(a,b,c)->Math.max(a, Math.max(b, c));
        System.out.println(maxFinder.Findmax(10,20,30));
    }
=======
interface MaxFinder{
    public int Findmax(int a, int b, int c);
}
class P9{
    public static void main(String[] args) {
        MaxFinder maxFinder=(a,b,c)->Math.max(a, Math.max(b, c));
        System.out.println(maxFinder.Findmax(10,20,30));
    }
>>>>>>> Stashed changes
}