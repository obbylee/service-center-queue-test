var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
export class Technician {
    // you can add your own attribute
    constructor(name, averageRepairTime) {
        this._name = name;
        this._averageRepairTime = averageRepairTime;
    }
    set name(name) {
        this._name = name;
    }
    get name() {
        return this._name;
    }
    set averageRepairTime(averageRepairTime) {
        this._averageRepairTime = averageRepairTime;
    }
    get averageRepairTime() {
        return this._averageRepairTime;
    }
    repairing(customer) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log(`Technician ${this._name} is repairing ${customer.name}'s phone. Customr phone is ${customer.phoneSeries} series.`);
            return new Promise((resolve) => {
                setTimeout(() => {
                    console.log(`REPAIRING DONE: ${this._name} FIXED ${customer.name}'s phone.`);
                    resolve(customer);
                }, this._averageRepairTime * 1000);
            });
        });
    }
}
export class Customer {
    // you can add your own attribute
    constructor(name, phoneSeries) {
        this._name = name;
        this._phoneSeries = phoneSeries;
    }
    set name(name) {
        this._name = name;
    }
    get name() {
        return this._name;
    }
    set phoneSeries(phoneSeries) {
        this._phoneSeries = phoneSeries;
    }
    get phoneSeries() {
        return this._phoneSeries;
    }
}
export class ServiceCenter {
    constructor(name, address, technicians, customers) {
        this._summary = [];
        this._name = name;
        this._address = address;
        this._technicians = technicians;
        this._customers = customers;
        this._queue = [...customers];
        // init jobs record
        this._completedJobs = new Map();
        technicians.forEach((worker) => this._completedJobs.set(worker.name, []));
    }
    get name() {
        return this._name;
    }
    get address() {
        return this._address;
    }
    get summary() {
        return this._summary;
    }
    processNextCustomer(technician) {
        return __awaiter(this, void 0, void 0, function* () {
            // first customr in the queue
            const customer = this._queue.shift();
            if (!customer) {
                console.log(`${technician.name} has no more customers to process.`);
                return;
            }
            const repairedCustomer = yield technician.repairing(customer);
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
            yield this.processNextCustomer(technician);
        });
    }
    startOperating() {
        return __awaiter(this, void 0, void 0, function* () {
            // Start technicians simultaneously
            yield Promise.all(this._technicians.map((tech) => this.processNextCustomer(tech)));
            // Final summary
            console.log("\n Service Center Log for Today:");
            console.table(this._summary);
        });
    }
}
// ====================================================================================
// MAIN
// ====================================================================================
// Define Technician
const dalton = new Technician("Dalton", 10); // 10 seconds
const wapol = new Technician("Wapol", 20); // 20 seconds
const technicians = [dalton, wapol];
const phoneSeriesList = ["Jaguar", "Leopard", "Lion"];
// Define Customer
// Generate 10 customers
const customers = new Array(10).fill(null).map((_, index) => {
    const randomSeries = phoneSeriesList[Math.floor(Math.random() * phoneSeriesList.length)];
    const customer = new Customer(`Customer ${index + 1}`, randomSeries);
    return customer;
});
// Define Service Center
const serviceCenter = new ServiceCenter("First Service Center", "Long Ring Long Land Street", technicians, customers);
console.log("Customer on queue: ");
console.table(customers);
console.log("\n");
// Begin Operating
console.log(`${serviceCenter.name} start operating today: `);
serviceCenter.startOperating().catch((err) => console.log(err));
