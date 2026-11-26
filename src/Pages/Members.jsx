
import { useEffect, useState } from "react";
import {
  Users,
  UserRound,
  UserCheck,
  CalendarDays,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  CheckCircle,
  Mail,
  Phone,
} from "lucide-react";

// Temporary sample members
const initialMembers = [
  {
    id: 1,
    name: "Mary Wanjiku",
    email: "mary@example.com",
    phone: "+254 712 345 678",
    role: "Treasurer",
    savings: 45000,
    status: "Active",
    joinedAt: "2026-11-15",
  },
  {
    id: 2,
    name: "John Kamau",
    email: "john@example.com",
    phone: "+254 722 987 654",
    role: "Member",
    savings: 32500,
    status: "Active",
    joinedAt: "2026-10-10",
  },
  {
    id: 3,
    name: "Grace Achieng",
    email: "grace@example.com",
    phone: "+254 733 111 222",
    role: "Member",
    savings: 28000,
    status: "Active",
    joinedAt: "2026-11-05",
  },
  {
    id: 4,
    name: "June",
    email: "june@example.com",
    phone: "+254 700 555 444",
    role: "Member",
    savings: 15000,
    status: "Inactive",
    joinedAt: "2026-09-02",
  },
];

// Add/Edit Member Modal
function MemberModal({ isOpen, onClose, onSave, editingMember }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Member",
    status: "Active",
  });

  // Reset the form whenever the modal opens
  // or a different member is selected.
  useEffect(
    function () {
      if (isOpen) {
        setForm({
          name: editingMember?.name || "",
          email: editingMember?.email || "",
          phone: editingMember?.phone || "",
          role: editingMember?.role || "Member",
          status: editingMember?.status || "Active",
        });
      }
    },
    [isOpen, editingMember],
  );

  if (!isOpen) return null;

  function handleChange(e) {
    const { name, value } = e.target;

    setForm(function (previous) {
      return {
        ...previous,
        [name]: value,
      };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim()
    ) {
      return;
    }

    onSave({
      ...form,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {editingMember ? "Edit Member" : "Add New Member"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter the member's information below.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Full Name
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter full name"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="member@example.com"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+254 7XX XXX XXX"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Role */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Member Role
            </label>

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
            >
              <option value="Member">Member</option>
              <option value="Treasurer">Treasurer</option>
            </select>

            <p className="mt-1 text-xs text-gray-500">
              The Chairperson manages member roles.
            </p>
          </div>

          {/* Status */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Membership Status
            </label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-700"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-gray-300 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 rounded-lg bg-[#104633] py-3 font-semibold text-white transition hover:bg-green-800"
            >
              {editingMember ? "Save Changes" : "Add Member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Statistics Card
function MemberCard({ title, value, description, icon: Icon }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-[0_5px_25px_rgba(0,0,0,0.08)]">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-medium text-gray-800 sm:text-lg">
          {title}
        </h3>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-800">
          <Icon size={22} />
        </div>
      </div>

      <h2 className="text-5xl font-bold tracking-tight text-[#263E43]">
        {value}
      </h2>

      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  );
}

// Main Members Page
function Members() {
  const [members, setMembers] = useState(initialMembers);

  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);

  const currentDate = new Date();

  // Search members
  const filteredMembers = members.filter(function (member) {
    const searchTerm = search.toLowerCase();

    return (
      member.name.toLowerCase().includes(searchTerm) ||
      member.email.toLowerCase().includes(searchTerm) ||
      member.phone.toLowerCase().includes(searchTerm)
    );
  });

  // Statistics
  const totalMembers = members.length;

  const activeMembers = members.filter(function (member) {
    return member.status === "Active";
  }).length;

  const newMembers = members.filter(function (member) {
    const joinedDate = new Date(member.joinedAt);

    return (
      joinedDate.getMonth() === currentDate.getMonth() &&
      joinedDate.getFullYear() === currentDate.getFullYear()
    );
  }).length;

  // Open Add Member Modal
  function handleAddMember() {
    setEditingMember(null);
    setIsModalOpen(true);
  }

  // Open Edit Member Modal
  function handleEditMember(member) {
    setEditingMember(member);
    setIsModalOpen(true);
  }

  // Add or Update Member
  function handleSaveMember(memberData) {
    if (editingMember) {
      setMembers(function (previous) {
        return previous.map(function (member) {
          return member.id === editingMember.id
            ? {
                ...member,
                ...memberData,
              }
            : member;
        });
      });
    } else {
      const newMember = {
        ...memberData,
        id: Date.now(),
        savings: 0,
        joinedAt: new Date().toISOString().slice(0, 10),
      };

      setMembers(function (previous) {
        return [...previous, newMember];
      });
    }

    setIsModalOpen(false);
    setEditingMember(null);
  }

  // Delete Member
  function handleDeleteMember(id) {
    const confirmed = window.confirm(
      "Are you sure you want to remove this member?",
    );

    if (!confirmed) return;

    setMembers(function (previous) {
      return previous.filter(function (member) {
        return member.id !== id;
      });
    });
  }

  // Generate Member Initials
  function getInitials(name) {
    return name
      .split(" ")
      .filter(Boolean)
      .map(function (word) {
        return word[0];
      })
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }

  // Close Modal
  function handleCloseModal() {
    setIsModalOpen(false);
    setEditingMember(null);
  }

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-5 py-6 sm:px-8 lg:px-10">
        <h1 className="text-4xl font-bold tracking-tight text-[#263E43] sm:text-5xl">
          Members
        </h1>

        <button
          onClick={handleAddMember}
          className="flex items-center gap-2 rounded-xl bg-[#104633] px-5 py-3 font-semibold text-white transition hover:bg-green-800"
        >
          <Plus size={22} />
          Add Member
        </button>
      </header>

      <main className="space-y-8 px-5 py-7 sm:px-8 lg:px-10">
        {/* Statistics */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <MemberCard
            title="Total Members"
            value={totalMembers}
            description="All registered members"
            icon={Users}
          />

          <MemberCard
            title="Active Members"
            value={activeMembers}
            description="Currently active members"
            icon={UserCheck}
          />

          <MemberCard
            title="New This Month"
            value={newMembers}
            description="Members who joined this month"
            icon={CalendarDays}
          />
        </section>

        {/* All Members */}
        <section className="rounded-2xl bg-white p-5 shadow-[0_5px_25px_rgba(0,0,0,0.08)] sm:p-7">
          <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-semibold text-[#263E43]">
                All Members
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Manage your chama members and their roles.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full lg:max-w-md">
              <Search
                size={21}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="search"
                placeholder="Search by name, email or phone..."
                value={search}
                onChange={function (e) {
                  setSearch(e.target.value);
                }}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 py-3 pl-12 pr-4 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>

          {/* Members Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left">
              <thead>
                <tr className="border-b border-gray-200 text-gray-700">
                  <th className="pb-4 font-semibold">Member</th>
                  <th className="pb-4 font-semibold">Contact</th>
                  <th className="pb-4 font-semibold">Role</th>
                  <th className="pb-4 font-semibold">Savings</th>
                  <th className="pb-4 font-semibold">Status</th>
                  <th className="pb-4 text-center font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredMembers.map(function (member) {
                  return (
                    <tr
                      key={member.id}
                      className="border-b border-gray-200 transition hover:bg-gray-50"
                    >
                      {/* Member Name */}
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-700">
                            {getInitials(member.name)}
                          </div>

                          <span className="whitespace-nowrap font-semibold text-gray-900">
                            {member.name}
                          </span>
                        </div>
                      </td>

                      {/* Contact Details */}
                      <td className="py-4 pr-4">
                        <div className="space-y-1">
                          <p className="flex items-center gap-2 whitespace-nowrap text-sm text-gray-800">
                            <Mail size={14} className="text-gray-400" />
                            {member.email}
                          </p>

                          <p className="flex items-center gap-2 whitespace-nowrap text-sm text-gray-500">
                            <Phone size={14} className="text-gray-400" />
                            {member.phone}
                          </p>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="py-4 pr-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                            member.role === "Treasurer"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-purple-100 text-purple-800"
                          }`}
                        >
                          {member.role}
                        </span>
                      </td>

                      {/* Savings */}
                      <td className="whitespace-nowrap py-4 pr-4 font-medium text-gray-800">
                        KES {Number(member.savings).toLocaleString("en-KE")}
                      </td>

                      {/* Status */}
                      <td className="py-4 pr-4">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
                            member.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {member.status === "Active" && (
                            <CheckCircle size={13} />
                          )}

                          {member.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={function () {
                              handleEditMember(member);
                            }}
                            className="flex items-center gap-1.5 rounded-full border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:border-green-700 hover:bg-green-50"
                          >
                            <Pencil size={16} />
                            Edit
                          </button>

                          <button
                            onClick={function () {
                              handleDeleteMember(member.id);
                            }}
                            className="flex items-center gap-1.5 rounded-full bg-[#D9534F] px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                          >
                            <Trash2 size={16} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Empty State */}
            {filteredMembers.length === 0 && (
              <div className="py-12 text-center">
                <UserRound
                  size={40}
                  className="mx-auto mb-3 text-gray-300"
                />

                <p className="font-semibold text-gray-700">
                  No members found
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Try another search or add a new member.
                </p>
              </div>
            )}
          </div>

          {/* Table Footer */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-500">
            <p>
              Showing {filteredMembers.length} of {totalMembers} members
            </p>

            <p>Total registered: {totalMembers}</p>
          </div>
        </section>
      </main>

      {/* Add/Edit Modal */}
      <MemberModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveMember}
        editingMember={editingMember}
      />
    </div>
  );
}

export default Members;
