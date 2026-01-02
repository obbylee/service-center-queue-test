export class Technician {
  private _name: string;
  private _averageRepairTime: number; // 1 minute ~ 1 second
  // you can add your own attribute

  constructor(name: string, averageRepairTime: number) {
    this._name = name;
    this._averageRepairTime = averageRepairTime;
  }

  public set name(name: string) {
    this._name = name;
  }

  public get name() {
    return this._name;
  }

  public set averageRepairTime(averageRepairTime: number) {
    this._averageRepairTime = averageRepairTime;
  }

  public get averageRepairTime() {
    return this._averageRepairTime;
  }

  public async repairing(customer: Customer) {
    console.log(
      `Technician ${this._name} is repairing ${customer.name}'s phone. Customr phone is ${customer.phoneSeries} series.`
    );

    return new Promise<Customer>((resolve) => {
      setTimeout(() => {
        console.log(
          `REPAIRING DONE: ${this._name} FIXED ${customer.name}'s phone.`
        );
        resolve(customer);
      }, this._averageRepairTime * 1000);
    });
  }
}

type PhoneSeries = "Jaguar" | "Leopard" | "Lion";

export class Customer {
  private _name: string;
  private _phoneSeries: PhoneSeries;
  // you can add your own attribute

  constructor(name: string, phoneSeries: PhoneSeries) {
    this._name = name;
    this._phoneSeries = phoneSeries;
  }

  public set name(name: string) {
    this._name = name;
  }

  public get name() {
    return this._name;
  }

  public set phoneSeries(phoneSeries: PhoneSeries) {
    this._phoneSeries = phoneSeries;
  }

  public get phoneSeries() {
    return this._phoneSeries;
  }

  // you can add your own method here
}

type RepairSummaryRow = {
  customerName: string;
  phoneSeries: PhoneSeries;
  repairedBy: string;
};

export class ServiceCenter {
  private _name: string;
  private _address: string;
  private _technicians: Technician[];
  private _customers: Customer[];
  // you can add your own attribute
  private _queue: Customer[];
  private _completedJobs: Map<string, Customer[]>;
  private _summary: RepairSummaryRow[] = [];

  constructor(
    name: string,
    address: string,
    technicians: Technician[],
    customers: Customer[]
  ) {
    this._name = name;
    this._address = address;
    this._technicians = technicians;
    this._customers = customers;
    this._queue = [...customers];
    // init jobs record
    this._completedJobs = new Map();
    technicians.forEach((worker) => this._completedJobs.set(worker.name, []));
  }

  public get name() {
    return this._name;
  }

  public get address() {
    return this._address;
  }

  public get summary() {
    return this._summary;
  }

  private async processNextCustomer(technician: Technician): Promise<void> {
    // first customr in the queue
    const customer = this._queue.shift();
    if (!customer) {
      console.log(`${technician.name} has no more customers to process.`);
      return;
    }

    const repairedCustomer = await technician.repairing(customer);

    this._summary.push({
      customerName: repairedCustomer.name,
      phoneSeries: repairedCustomer.phoneSeries,
      repairedBy: technician.name,
    });

    // record completed job
    const jobs = this._completedJobs.get(technician.name);
    if (jobs) {
      jobs.push(repairedCustomer);
    }

    if (this._queue.length > 0) {
      console.log(`${technician.name} is available, calling next customer...`);
    }

    // recursively process next customer
    await this.processNextCustomer(technician);
  }

  public async startOperating() {
    // Start technicians simultaneously
    await Promise.all(
      this._technicians.map((tech) => this.processNextCustomer(tech))
    );

    // Final summary
    console.log("\n Service Center Log for Today:");
    console.table(this._summary);
  }

  // you can add your own method here
}

// ====================================================================================
// MAIN
// ====================================================================================

// Define Technician
const dalton = new Technician("Dalton", 10); // 10 seconds
const wapol = new Technician("Wapol", 20); // 20 seconds
const technicians = [dalton, wapol];

const phoneSeriesList: PhoneSeries[] = ["Jaguar", "Leopard", "Lion"];

// Define Customer
// Generate 10 customers
const customers = new Array(10).fill(null).map((_, index) => {
  const randomSeries =
    phoneSeriesList[Math.floor(Math.random() * phoneSeriesList.length)];

  const customer = new Customer(`Customer ${index + 1}`, randomSeries);
  return customer;
});

// Define Service Center
const serviceCenter: ServiceCenter = new ServiceCenter(
  "First Service Center",
  "Long Ring Long Land Street",
  technicians,
  customers
);
console.log("Customer on queue: ");
console.table(customers);
console.log("\n");

// Begin Operating
console.log(`${serviceCenter.name} start operating today: `);
serviceCenter.startOperating().catch((err) => console.log(err));
