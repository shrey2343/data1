<<<<<<< Updated upstream
interface VowelCounter{
    public int count(String s);
}
class P2{
    public static void main(String[] args) {
        VowelCounter vowel=s->{
            int count=0;
            for(char c:s.toLowerCase().toCharArray()){
                if(c=='a'||c=='e'||c=='i'||c=='o'||c=='u'){
                    count++;
                }
            }
            return count;
        };
        System.out.println("Vowel Count is  : "+vowel.count("Shreya"));
    }
=======
interface VowelCounter{
    public int count(String s);
}
class P2{
    public static void main(String[] args) {
        VowelCounter vowel=s->{
            int count=0;
            for(char c:s.toLowerCase().toCharArray()){
                if(c=='a'||c=='e'||c=='i'||c=='o'||c=='u'){
                    count++;
                }
            }
            return count;
        };
        System.out.println("Vowel Count is  : "+vowel.count("Shreya"));
    }
>>>>>>> Stashed changes
}