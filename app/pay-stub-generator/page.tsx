
"use client";

import { useMemo, useState } from "react";

type PayType = "hourly" | "salary";

type Deduction = {
  id: number;
  description: string;
  amount: string;
};

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

export default function PayStubGeneratorPage() {
  const [company, setCompany] = useState("ABC Company");
  const [companyAddress, setCompanyAddress] = useState("123 Main Street, New York, NY");
  const [employee, setEmployee] = useState("John Doe");
  const [employeeId, setEmployeeId] = useState("EMP001");
  const [payPeriodStart, setPayPeriodStart] = useState("2026-11-16");
  const [payPeriodEnd, setPayPeriodEnd] = useState("2026-11-30");
  const [payDate, setPayDate] = useState("2026-12-01");

  const [payType, setPayType] = useState<PayType>("hourly");
  const [hourlyRate, setHourlyRate] = useState("25");
  const [hoursWorked, setHoursWorked] = useState("80");
  const [salaryAmount, setSalaryAmount] = useState("2000");

  const [deductions, setDeductions] = useState<Deduction[]>([
    { id: 1, description: "Federal Tax", amount: "150" },
    { id: 2, description: "Health Insurance", amount: "50" },
  ]);
  const [nextDeductionId, setNextDeductionId] = useState(3);

  const grossPay = useMemo(() => {
    if (payType === "hourly") {
      return Math.max(0, Number(hourlyRate) || 0) *
        Math.max(0, Number(hoursWorked) || 0);
    }
    return Math.max(0, Number(salaryAmount) || 0);
  }, [payType, hourlyRate, hoursWorked, salaryAmount]);

  const totalDeductions = useMemo(
    () =>
      deductions.reduce(
        (total, item) => total + Math.max(0, Number(item.amount) || 0),
        0
      ),
    [deductions]
  );

  const netPay = grossPay - totalDeductions;

  const updateDeduction = (
    id: number,
    field: "description" | "amount",
    value: string
  ) => {
    setDeductions((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const addDeduction = () => {
    setDeductions((current) => [
      ...current,
      { id: nextDeductionId, description: "", amount: "" },
    ]);
    setNextDeductionId((current) => current + 1);
  };

  const removeDeduction = (id: number) => {
    setDeductions((current) => current.filter((item) => item.id !== id));
  };

  const formatDate = (date: string) => {
    if (!date) return "—";
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  return (
    <main className="psg-page">
      <div className="psg-container">
        <div className="psg-heading">
          <span className="psg-eyebrow">STUBCREATOR TOOL</span>
          <h1>Pay Stub Generator</h1>
          <p>
            Enter your information and see your pay stub update instantly.
          </p>
        </div>

        <div className="psg-layout">
          <section className="psg-form">
            <div className="psg-card">
              <div className="psg-card-heading">
                <span className="psg-step">01</span>
                <div>
                  <h2>Company information</h2>
                  <p>Enter the employer details.</p>
                </div>
              </div>

              <div className="psg-fields">
                <label className="psg-field psg-full">
                  Company name
                  <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company name" />
                </label>
                <label className="psg-field psg-full">
                  Company address
                  <input value={companyAddress} onChange={(e) => setCompanyAddress(e.target.value)} placeholder="Company address" />
                </label>
              </div>
            </div>

            <div className="psg-card">
              <div className="psg-card-heading">
                <span className="psg-step">02</span>
                <div>
                  <h2>Employee information</h2>
                  <p>Enter the employee details.</p>
                </div>
              </div>

              <div className="psg-fields">
                <label className="psg-field">
                  Employee name
                  <input value={employee} onChange={(e) => setEmployee(e.target.value)} placeholder="Employee name" />
                </label>
                <label className="psg-field">
                  Employee ID
                  <input value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} placeholder="Employee ID" />
                </label>
              </div>
            </div>

            <div className="psg-card">
              <div className="psg-card-heading">
                <span className="psg-step">03</span>
                <div>
                  <h2>Pay period</h2>
                  <p>Choose the dates for this pay stub.</p>
                </div>
              </div>

              <div className="psg-fields">
                <label className="psg-field">
                  Period start
                  <input type="date" value={payPeriodStart} onChange={(e) => setPayPeriodStart(e.target.value)} />
                </label>
                <label className="psg-field">
                  Period end
                  <input type="date" value={payPeriodEnd} onChange={(e) => setPayPeriodEnd(e.target.value)} />
                </label>
                <label className="psg-field psg-full">
                  Pay date
                  <input type="date" value={payDate} onChange={(e) => setPayDate(e.target.value)} />
                </label>
              </div>
            </div>

            <div className="psg-card">
              <div className="psg-card-heading">
                <span className="psg-step">04</span>
                <div>
                  <h2>Earnings</h2>
                  <p>Choose how the employee is paid.</p>
                </div>
              </div>

              <div className="psg-pay-toggle">
                <button
                  type="button"
                  className={payType === "hourly" ? "active" : ""}
                  onClick={() => setPayType("hourly")}
                >
                  Hourly
                </button>
                <button
                  type="button"
                  className={payType === "salary" ? "active" : ""}
                  onClick={() => setPayType("salary")}
                >
                  Salary
                </button>
              </div>

              {payType === "hourly" ? (
                <div className="psg-fields">
                  <label className="psg-field">
                    Hourly rate ($)
                    <input type="number" min="0" step="0.01" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} />
                  </label>
                  <label className="psg-field">
                    Hours worked
                    <input type="number" min="0" step="0.01" value={hoursWorked} onChange={(e) => setHoursWorked(e.target.value)} />
                  </label>
                </div>
              ) : (
                <div className="psg-fields">
                  <label className="psg-field psg-full">
                    Salary for this pay period ($)
                    <input type="number" min="0" step="0.01" value={salaryAmount} onChange={(e) => setSalaryAmount(e.target.value)} />
                  </label>
                </div>
              )}

              <div className="psg-gross-summary">
                <span>Calculated gross pay</span>
                <strong>{money(grossPay)}</strong>
              </div>
            </div>

            <div className="psg-card">
              <div className="psg-card-heading">
                <span className="psg-step">05</span>
                <div>
                  <h2>Deductions</h2>
                  <p>Add the deductions you want to display.</p>
                </div>
              </div>

              <div className="psg-deduction-list">
                {deductions.map((item) => (
                  <div className="psg-deduction-row" key={item.id}>
                    <label className="psg-field">
                      Description
                      <input
                        value={item.description}
                        onChange={(e) => updateDeduction(item.id, "description", e.target.value)}
                        placeholder="e.g. Insurance"
                      />
                    </label>
                    <label className="psg-field">
                      Amount ($)
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.amount}
                        onChange={(e) => updateDeduction(item.id, "amount", e.target.value)}
                        placeholder="0.00"
                      />
                    </label>
                    <button
                      type="button"
                      className="psg-remove"
                      onClick={() => removeDeduction(item.id)}
                      aria-label="Remove deduction"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <button type="button" className="psg-add-button" onClick={addDeduction}>
                + Add deduction
              </button>

              <div className="psg-gross-summary">
                <span>Total deductions</span>
                <strong>{money(totalDeductions)}</strong>
              </div>
            </div>
          </section>

          <aside className="psg-preview-column">
            <div className="psg-preview-top">
              <div>
                <h2>Live preview</h2>
                <p>Your pay stub updates as you type.</p>
              </div>
              <button type="button" className="psg-print-button" onClick={() => window.print()}>
                Print / Save PDF
              </button>
            </div>

            <div className="psg-paper">
              <div className="psg-paper-header">
                <div>
                  <strong className="psg-paper-brand">STUB<span>CREATOR</span></strong>
                  <p>{company || "Company name"}</p>
                  <small>{companyAddress || "Company address"}</small>
                </div>
                <strong className="psg-paper-title">PAY STUB</strong>
              </div>

              <div className="psg-paper-details">
                <div><span>Employee</span><strong>{employee || "—"}</strong></div>
                <div><span>Employee ID</span><strong>{employeeId || "—"}</strong></div>
                <div><span>Pay period</span><strong>{formatDate(payPeriodStart)} – {formatDate(payPeriodEnd)}</strong></div>
                <div><span>Pay date</span><strong>{formatDate(payDate)}</strong></div>
              </div>

              <div className="psg-paper-section-title">EARNINGS</div>
              <div className="psg-paper-table">
                <div className="psg-paper-table-head">
                  <span>Description</span>
                  <span>Hours / Rate</span>
                  <span>Amount</span>
                </div>
                {payType === "hourly" ? (
                  <div className="psg-paper-table-row">
                    <span>Regular Pay</span>
                    <span>{Number(hoursWorked) || 0} hrs × {money(Number(hourlyRate) || 0)}</span>
                    <strong>{money(grossPay)}</strong>
                  </div>
                ) : (
                  <div className="psg-paper-table-row">
                    <span>Salary</span>
                    <span>—</span>
                    <strong>{money(grossPay)}</strong>
                  </div>
                )}
                <div className="psg-paper-total">
                  <span>Gross Pay</span>
                  <strong>{money(grossPay)}</strong>
                </div>
              </div>

              <div className="psg-paper-section-title">DEDUCTIONS</div>
              <div className="psg-paper-table">
                {deductions.filter((item) => item.description.trim() || item.amount).length > 0 ? (
                  deductions
                    .filter((item) => item.description.trim() || item.amount)
                    .map((item) => (
                      <div className="psg-paper-table-row" key={item.id}>
                        <span>{item.description || "Deduction"}</span>
                        <span></span>
                        <strong>{money(Number(item.amount) || 0)}</strong>
                      </div>
                    ))
                ) : (
                  <p className="psg-empty">No deductions added</p>
                )}
                <div className="psg-paper-total">
                  <span>Total Deductions</span>
                  <strong>{money(totalDeductions)}</strong>
                </div>
              </div>

              <div className="psg-net-pay">
                <span>NET PAY</span>
                <strong>{money(netPay)}</strong>
              </div>

              <p className="psg-paper-note">
                Demo preview – figures are based on the information entered.
              </p>
            </div>

            <div className="psg-preview-summary">
              <div>
                <span>Gross pay</span>
                <strong>{money(grossPay)}</strong>
              </div>
              <div>
                <span>Deductions</span>
                <strong>{money(totalDeductions)}</strong>
              </div>
              <div className="net">
                <span>Net pay</span>
                <strong>{money(netPay)}</strong>
              </div>
            </div>
          </aside>
        </div>

        <p className="psg-disclaimer">
          This is a demonstration tool. It does not calculate or verify payroll taxes,
          withholding, or legal pay requirements. Review all figures before using
          any generated document.
        </p>
      </div>
    </main>
  );
}
