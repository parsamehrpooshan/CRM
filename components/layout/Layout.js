import Link from "next/link";

function Layout({ children }) {
  return (
    <>
      <header className="header">
        <h2>Botostart CRM</h2>
        <Link href="/add-customer">Add Customer</Link>
      </header>
      <div className="main">{children}</div>
      <footer className="footer">
        developed by
        <a
          href="https://github.com/parsamehrpooshan"
          target="_blank"
          rel="noreferrer"
        >
          Parsa Mehrpooshan
        </a>
        |
        <a href="https://botostart.ir" target="_blank" rel="noreferrer">
          Botostart
        </a>{" "}
        Next.js course | CRM Project &copy;
      </footer>
    </>
  );
}

export default Layout;
