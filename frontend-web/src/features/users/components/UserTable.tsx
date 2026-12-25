import { UserCircle } from "lucide-react";

import UserActions from "./UserActions";

import type { User } from "../types";

type Props = {
  users: User[];

  onEdit: (user: User) => void;

  onResetPassword: (user: User) => void;

  onDeactivate: (user: User) => void;

  onActivate: (user: User) => void;
};

const StatusBadge = ({ status }: { status: "ACTIVE" | "INACTIVE" }) => {
  return status === "ACTIVE" ? (
    <span
      className="
        inline-flex
        items-center
        rounded-full
        bg-green-100
        px-3
        py-1
        text-xs
        font-medium
        text-green-700
      "
    >
      Active
    </span>
  ) : (
    <span
      className="
        inline-flex
        items-center
        rounded-full
        bg-red-100
        px-3
        py-1
        text-xs
        font-medium
        text-red-700
      "
    >
      Inactive
    </span>
  );
};

const UserTable = ({
  users,
  onEdit,
  onResetPassword,
  onDeactivate,
  onActivate,
}: Props) => {
  if (users.length === 0) {
    return (
      <div
        className="
          flex
          flex-col
          items-center
          justify-center
          rounded-xl
          border
          bg-white
          py-16
          text-center
        "
      >
        <div
          className="
            mb-4
            rounded-full
            bg-muted
            p-4
            text-2xl
          "
        >
          👥
        </div>

        <h3 className="text-lg font-semibold">No users found</h3>

        <p
          className="
            mt-1
            text-sm
            text-muted-foreground
          "
        >
          Add your first GreenPOS user to get started.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}

      <div
        className="
          hidden
          overflow-hidden
          rounded-xl
          border
          bg-white
          md:block
        "
      >
        <table className="w-full">
          <thead
            className="
              border-b
              bg-muted/50
            "
          >
            <tr>
              <th
                className="
                  px-4
                  py-3
                  text-left
                  text-sm
                  font-medium
                "
              >
                User
              </th>

              <th
                className="
                  px-4
                  py-3
                  text-left
                  text-sm
                  font-medium
                "
              >
                Email
              </th>

              <th
                className="
                  px-4
                  py-3
                  text-left
                  text-sm
                  font-medium
                "
              >
                Role
              </th>

              <th
                className="
                  px-4
                  py-3
                  text-left
                  text-sm
                  font-medium
                "
              >
                Status
              </th>

              <th
                className="
                  px-4
                  py-3
                  text-right
                  text-sm
                  font-medium
                "
              >
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="
                    border-b
                    last:border-0
                    hover:bg-muted/30
                  "
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="
                          flex
                          h-9
                          w-9
                          items-center
                          justify-center
                          rounded-full
                          bg-muted
                        "
                    >
                      <UserCircle size={22} />
                    </div>

                    <div>
                      <p className="font-medium">
                        {user.firstName} {user.lastName}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3 text-sm">{user.email}</td>

                <td className="px-4 py-3">
                  <span
                    className="
                        rounded-full
                        bg-blue-100
                        px-3
                        py-1
                        text-xs
                        font-medium
                        text-blue-700
                      "
                  >
                    {user.role}
                  </span>
                </td>

                <td className="px-4 py-3">
                  <StatusBadge status={user.status} />
                </td>

                <td className="px-4 py-3 text-right">
                  <UserActions
                    user={user}
                    onEdit={onEdit}
                    onResetPassword={onResetPassword}
                    onDeactivate={onDeactivate}
                    onActivate={onActivate}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}

      <div
        className="
          space-y-3
          md:hidden
        "
      >
        {users.map((user) => (
          <div
            key={user.id}
            className="
                rounded-xl
                border
                bg-white
                p-4
              "
          >
            <div
              className="
                  flex
                  items-start
                  justify-between
                "
            >
              <div className="flex gap-3">
                <div
                  className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-full
                      bg-muted
                    "
                >
                  <UserCircle size={24} />
                </div>

                <div>
                  <p className="font-semibold">
                    {user.firstName} {user.lastName}
                  </p>

                  <p
                    className="
                        text-sm
                        text-muted-foreground
                      "
                  >
                    {user.email}
                  </p>
                </div>
              </div>

              <UserActions
                user={user}
                onEdit={onEdit}
                onResetPassword={onResetPassword}
                onDeactivate={onDeactivate}
                onActivate={onActivate}
              />
            </div>

            <div
              className="
                  mt-4
                  grid
                  grid-cols-2
                  gap-4
                  text-sm
                "
            >
              <div>
                <p className="text-muted-foreground">Role</p>

                <p className="font-medium">{user.role}</p>
              </div>

              <div>
                <p className="text-muted-foreground">Status</p>

                <StatusBadge status={user.status} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default UserTable;
