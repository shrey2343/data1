class For8{
    public static void main(String args[]){
        int num1=0;
        int num2=1;
        int num3;
        System.out.println("Fabonacci series:");
        System.out.println(num1+" "+num2);
        for(int i=3;i<=5-2;i++){
            num3=num1+num2;
            System.out.println(" "+num3);
            num1=num2;
            num2=num3;
        }
        }
    }
