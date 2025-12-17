import { Entity } from "@/lib/types";

export default function EntitiesTable({
  entities,
}: {
  entities: Entity[];
}) {
  if (!entities || entities.length === 0) {
    return (
      <p className="text-xs text-gray-500">
        No entities detected
      </p>
    );
  }

  return (
    <div className="mt-3">
      <p className="font-medium text-gray-900">
        Entities
      </p>

      <table className="w-full text-xs border mt-2 text-gray-900">
        <thead className="bg-gray-100 text-gray-900">
          <tr>
            <th className="border px-2 py-1 text-left">
              Text
            </th>
            <th className="border px-2 py-1 text-left">
              Label
            </th>
            <th className="border px-2 py-1 text-left">
              Category
            </th>
          </tr>
        </thead>
        <tbody>
          {entities.map((e, i) => (
            <tr key={i}>
              <td className="border px-2 py-1">
                {e.extracted_entity_text}
              </td>
              <td className="border px-2 py-1">
                {e.canonical_entity_label}
              </td>
              <td className="border px-2 py-1">
                {e.entity_category}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
