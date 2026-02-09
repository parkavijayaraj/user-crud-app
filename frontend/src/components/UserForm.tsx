import { userFormConfig } from "../config/userFormConfig";

export default function UserForm({ data, setData }: any) {
  return (
    <>
      {userFormConfig.map(field => (
        <div key={field.name}>
          <label>{field.label}</label>
          <input
            required={field.required}
            value={data[field.name] || ""}
            onChange={e =>
              setData({ ...data, [field.name]: e.target.value })
            }
          />
        </div>
      ))}
    </>
  );
}
