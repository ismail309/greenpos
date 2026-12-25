import { useState } from "react";
import { toast } from "sonner";

import Button from "@/shared/components/common/Button";
import ConfirmModal from "@/shared/components/common/ConfirmModal";

import EditUserModal from "../components/EditUserModal";
import ResetPasswordModal from "../components/ResetPasswordModal";
import UserFormModal from "../components/UserFormModal";
import UserTable from "../components/UserTable";

import { users as initialUsers } from "../data";

import type { User } from "../types";

const UsersPage = () => {
  const [users, setUsers] = useState<User[]>(initialUsers);

  const [showForm, setShowForm] = useState(false);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [showEdit, setShowEdit] = useState(false);

  const [showReset, setShowReset] = useState(false);

  const [showDeactivate, setShowDeactivate] = useState(false);

  const handleCreateUser = (user: User) => {
    setUsers((prev) => [...prev, user]);

    setShowForm(false);

    toast.success("User created successfully");
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === updatedUser.id ? updatedUser : user)),
    );

    setShowEdit(false);

    setSelectedUser(null);

    toast.success("User updated successfully");
  };

  const handleActivate = (user: User) => {
    setUsers((prev) =>
      prev.map((item) =>
        item.id === user.id
          ? {
              ...item,
              status: "ACTIVE",
            }
          : item,
      ),
    );

    toast.success("User activated successfully");
  };

  const handleDeactivate = () => {
    if (!selectedUser) return;

    setUsers((prev) =>
      prev.map((item) =>
        item.id === selectedUser.id
          ? {
              ...item,
              status: "INACTIVE",
            }
          : item,
      ),
    );

    setShowDeactivate(false);

    setSelectedUser(null);

    toast.success("User deactivated successfully");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}

      <div
        className="
          flex
          flex-col
          gap-4
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <div>
          <h1 className="text-2xl font-bold">Users</h1>

          <p className="text-sm text-muted-foreground">
            Manage GreenPOS users and permissions
          </p>
        </div>

        <Button className="w-full sm:w-auto" onClick={() => setShowForm(true)}>
          + Add User
        </Button>
      </div>

      {/* Table */}

      <UserTable
        users={users}
        onEdit={(user) => {
          setSelectedUser(user);

          setShowEdit(true);
        }}
        onResetPassword={(user) => {
          setSelectedUser(user);

          setShowReset(true);
        }}
        onDeactivate={(user) => {
          setSelectedUser(user);

          setShowDeactivate(true);
        }}
        onActivate={handleActivate}
      />

      {/* Modals */}

      <UserFormModal
        open={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleCreateUser}
      />

      <EditUserModal
        key={selectedUser?.id}
        open={showEdit}
        user={selectedUser}
        onClose={() => {
          setShowEdit(false);

          setSelectedUser(null);
        }}
        onSubmit={handleUpdateUser}
      />

      <ResetPasswordModal
        open={showReset}
        userId={selectedUser?.id ?? null}
        onClose={() => {
          setShowReset(false);

          setSelectedUser(null);
        }}
      />

      <ConfirmModal
        open={showDeactivate}
        title="Deactivate User"
        description={`Are you sure you want to deactivate ${
          selectedUser?.firstName ?? "this user"
        }?`}
        confirmText="Deactivate"
        onClose={() => {
          setShowDeactivate(false);

          setSelectedUser(null);
        }}
        onConfirm={handleDeactivate}
      />
    </div>
  );
};

export default UsersPage;
