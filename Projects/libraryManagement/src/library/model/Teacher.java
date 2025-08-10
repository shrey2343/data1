package library.model;

public class Teacher {
    private int id;
    private String name;
    private String subject;
    private String address;

    public Teacher(int id, String name, String subject, String address) {
        this.id = id;
        this.name = name;
        this.subject = subject;
        this.address = address;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    @Override
    public String toString() {
        return "Teacher [ID=" + id + ", Name=" + name + ", Subject=" + subject + ", Address=" + address + "]";
    }
}
