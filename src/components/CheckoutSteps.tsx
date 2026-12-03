import { Icon } from "./ui";

const steps = ["Cart", "Checkout", "Confirmation"];

export default function CheckoutSteps({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="checkout-steps" aria-label="Checkout progress">
      {steps.map((label, index) => {
        const step = index + 1;
        const state = step < current ? "done" : step === current ? "active" : "upcoming";
        return (
          <li className={state} key={label} aria-current={state === "active" ? "step" : undefined}>
            <span>{state === "done" ? <Icon name="check" size={12} /> : `0${step}`}</span>
            <b>{label}</b>
          </li>
        );
      })}
    </ol>
  );
}
