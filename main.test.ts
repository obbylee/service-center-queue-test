import { describe, it, expect, vi, beforeEach } from "vitest";
import { Technician, Customer, ServiceCenter } from "./main.js"; // note .js for ES module

// Helper to speed up async timer functions
vi.useFakeTimers();

describe("Technician class", () => {
  it("should repair a customer and return it", async () => {
    const tech = new Technician("Dalton", 1);
    const cust = new Customer("Alice", "Jaguar");

    const promise = tech.repairing(cust);

    // Fast-forward the timers
    vi.advanceTimersByTime(1000);

    const result = await promise;
    expect(result).toBe(cust);
  });

  it("should allow changing name and averageRepairTime", () => {
    const tech = new Technician("OldName", 5);
    tech.name = "NewName";
    tech.averageRepairTime = 10;

    expect(tech.name).toBe("NewName");
    expect(tech.averageRepairTime).toBe(10);
  });
});

describe("Customer class", () => {
  it("should allow changing name and phoneSeries", () => {
    const cust = new Customer("Bob", "Leopard");
    cust.name = "Charlie";
    cust.phoneSeries = "Lion";

    expect(cust.name).toBe("Charlie");
    expect(cust.phoneSeries).toBe("Lion");
  });
});

describe("ServiceCenter class", () => {
  let tech1: Technician;
  let tech2: Technician;
  let cust1: Customer;
  let cust2: Customer;
  let center: ServiceCenter;

  beforeEach(() => {
    tech1 = new Technician("Tech1", 1);
    tech2 = new Technician("Tech2", 1);
    cust1 = new Customer("Customer1", "Jaguar");
    cust2 = new Customer("Customer2", "Leopard");

    center = new ServiceCenter(
      "Test Center",
      "Test Address",
      [tech1, tech2],
      [cust1, cust2]
    );
  });

  it("should process all customers and produce a summary", async () => {
    const promise = center.startOperating();

    // Fast-forward timers to simulate repairs instantly
    vi.advanceTimersByTime(2000);

    await promise;

    expect(center.summary.length).toBe(2);
    expect(center.summary[0].customerName).toBe("Customer1");
    expect(center.summary[1].customerName).toBe("Customer2");
  });
});
