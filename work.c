
int main() {
    char name[50];
    int units;
    char status[50];

    printf("Enter student name: ");
    scanf("%s", name);

    printf("Enter number of registered units: ");
    scanf("%d", &units);

    if (units > 7) {
        sprintf(status, "Overload - Approval Required");
    } else {
        sprintf(status, "Registration Accepted");
    }

    printf("\n--- Registration Summary ---\n");
    printf("Student Name: %s\n", name);
    printf("Units Registered: %d\n", units);
    printf("Status: %s\n", status);

    return 0;
}