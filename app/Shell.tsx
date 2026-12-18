import Backdrop from "./Backdrop";

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Backdrop />
      <div className="veil" aria-hidden="true" />
      {children}
    </>
  );
}
