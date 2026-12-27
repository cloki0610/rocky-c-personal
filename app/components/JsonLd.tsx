/** Structured data for search engines; "<" is escaped so text cannot close the tag. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json">
      {JSON.stringify(data).replace(/</g, "\\u003c")}
    </script>
  );
}
