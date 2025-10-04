import { useState, type FormEvent } from "react"
import { usePhone } from "../api/hooks/useTeacher"

interface User {
  id: string
  f_name: string
  l_name: string
  gender: "male" | "female"
  address: string
}

const Hero = () => {
  const [newUser, setNewUser] = useState<Omit<User, "id">>({
    f_name: "",
    l_name: "",
    gender: "male",
    address: "",
  })

  const { getPhone, createPhone, deletePhone, uptadePhone } = usePhone()
  const [editingItem, setEditingItem] = useState<User | null>(null)
  const { data } = getPhone()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setNewUser((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      if (editingItem) {
        await uptadePhone.mutateAsync({
          id: editingItem.id,
          ...newUser,
        })
      } else {
        await createPhone.mutate(newUser)
      }
      setEditingItem(null)
      setNewUser({ f_name: "", l_name: "", gender: "male", address: "" })
    } catch (error) {
      console.error("Error:", error)
    }
  }

  const handleDelete = (id: string | undefined) => {
    if (!id) return
    deletePhone.mutate(id)
  }

  const handleUpdate = (item: User) => {
    setNewUser({
      f_name: item.f_name,
      l_name: item.l_name,
      gender: item.gender,
      address: item.address,
    })
    setEditingItem(item)
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="f_name"
          placeholder="First name"
          value={newUser.f_name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="l_name"
          placeholder="Last name"
          value={newUser.l_name}
          onChange={handleChange}
        />
        <select
          name="gender"
          value={newUser.gender}
          onChange={handleChange}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={newUser.address}
          onChange={handleChange}
        />
        <button type="submit">{editingItem ? "Update" : "Submit"}</button>
      </form>

      <ul>
        {data?.map((item: User) => (
          <li key={item.id}>
            {item.f_name} {item.l_name} - {item.gender} - {item.address}
            <button onClick={() => handleDelete(item.id)}>Delete</button>
            <button onClick={() => handleUpdate(item)}>Update</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Hero
