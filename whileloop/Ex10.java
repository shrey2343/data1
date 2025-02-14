class Ex10{
    public static void main (String args[]){
       float i=1f,sum=0;
        while(i<=10){
           System.out.print("1/"+i+"+");
            sum=sum+1/i;
            i++;
        }
        System.out.println();
        System.out.print("sum="+sum);
    }
}