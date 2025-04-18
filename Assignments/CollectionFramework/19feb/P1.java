<<<<<<< Updated upstream
interface I1{
    public String compare(int a,int b);
}
class P1{
    public static void main(String[] args) {
        I1 obj=(a,b)->{
            if(a>b){
                return ("Greater");
            }
            else if(a<b){
                return ("Smaller");
            }
            else{
                return ("Equals");
            }
        };
        int num1=10;
        int num2=20;

        System.out.println("Comparison : "+obj.compare(num1, num2));

        System.out.println("Comparison result : "+obj.compare(90,30));
        System.out.println("Comparison result : "+obj.compare(5, 5));
    }
=======
interface I1{
    public String compare(int a,int b);
}
class P1{
    public static void main(String[] args) {
        I1 obj=(a,b)->{
            if(a>b){
                return ("Greater");
            }
            else if(a<b){
                return ("Smaller");
            }
            else{
                return ("Equals");
            }
        };
        int num1=10;
        int num2=20;

        System.out.println("Comparison : "+obj.compare(num1, num2));

        System.out.println("Comparison result : "+obj.compare(90,30));
        System.out.println("Comparison result : "+obj.compare(5, 5));
    }
>>>>>>> Stashed changes
}