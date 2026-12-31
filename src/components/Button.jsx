export default function Button({ className = "", ...p }) {
  return <button type="button" className={`btn min-h-12 rounded-full px-7 py-3 text-[17px] font-medium ${className}`} {...p} />;
}
