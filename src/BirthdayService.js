import { GreetingDelivery } from "./GreetingDelivery";

export class BirthdayService {
  constructor(employeesRepository, greetingsDelivery) {
    this.employeesRepository = employeesRepository;
    this.greetingsDelivery = greetingsDelivery;
  }

  sendGreetings(ourDate) {
    const employees = this.employeesRepository.getEmployeesByBirthday(ourDate);
    employees.forEach((employee) => {
      this.greetingsDelivery.sendGreetingToEmployee(employee);
    });
  }
}
