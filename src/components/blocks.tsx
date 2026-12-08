import Link from "next/link";

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="crumbs wrap" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        {items.map((item) => (
          <li key={item.label}>
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SizeTable() {
  return (
    <div className="table-wrap">
      <table>
        <caption>Sheet sizes used for every bed set in this catalogue</caption>
        <thead>
          <tr>
            <th>Size</th>
            <th>Sheet</th>
            <th>Usual mattress</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Single</td>
            <td>about 60 × 90 in</td>
            <td>about 36 × 75 in</td>
          </tr>
          <tr>
            <td>Double</td>
            <td>about 90 × 100 in</td>
            <td>about 60–72 × 75 in</td>
          </tr>
          <tr>
            <td>King</td>
            <td>about 108 × 108 in</td>
            <td>about 78 × 72–80 in</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function FabricTable() {
  return (
    <div className="table-wrap">
      <table>
        <caption>How the six cloths differ</caption>
        <thead>
          <tr>
            <th>Cloth</th>
            <th>Feels like</th>
            <th>Choose it for</th>
            <th>Keep in mind</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Cotton</td>
            <td>Dry, matte</td>
            <td>Nights across most of the year</td>
            <td>It creases a little</td>
          </tr>
          <tr>
            <td>Satin</td>
            <td>Smooth, a soft shine</td>
            <td>Gifting, weddings, a dressed bed</td>
            <td>It can feel slippery</td>
          </tr>
          <tr>
            <td>Linen</td>
            <td>Textured, airy</td>
            <td>Heat, and a relaxed room</td>
            <td>Crease is the finish</td>
          </tr>
          <tr>
            <td>Microfiber</td>
            <td>Soft, even</td>
            <td>Guest beds and easy washing</td>
            <td>It can sleep warmer</td>
          </tr>
          <tr>
            <td>Flannel</td>
            <td>Brushed, cosy</td>
            <td>Cold nights</td>
            <td>Too warm for peak summer</td>
          </tr>
          <tr>
            <td>Kids</td>
            <td>Printed, light grounds</td>
            <td>A child’s bed</td>
            <td>Wash before the first night</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
