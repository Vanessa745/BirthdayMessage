import { GreetingDelivery } from "./GreetingDelivery";

export class BirthdayService {
  constructor(employeesRepository) {
    this.employeesRepository = employeesRepository;
  }

  sendGreetings(ourDate, smtpUrl, smtpPort, transport) {
    let greetingDelivery = new GreetingDelivery();
    const employees = this.employeesRepository.getEmployeesByBirthday(ourDate);
    employees.forEach((employee) => {
      greetingDelivery.sendGreetingToEmployee(employee, smtpUrl, smtpPort, transport);
    });
  }
}
