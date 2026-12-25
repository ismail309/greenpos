import { MoreVertical } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/common/DropdownMenu";

import type { User } from "../types";

type Props = {
  user: User;

  onEdit: (user: User) => void;

  onResetPassword: (user: User) => void;

  onDeactivate: (user: User) => void;

  onActivate: (user: User) => void;
};

const UserActions = ({
  user,
  onEdit,
  onResetPassword,
  onDeactivate,
  onActivate,
}: Props) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-md
            border
            bg-white
            hover:bg-muted
            focus:outline-none
          "
        >
          <MoreVertical size={18} />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuItem
          className="cursor-pointer"
          onClick={() => onEdit(user)}
        >
          Edit User
        </DropdownMenuItem>

        <DropdownMenuItem
          className="cursor-pointer"
          onClick={() => onResetPassword(user)}
        >
          Reset Password
        </DropdownMenuItem>

        {user.status === "ACTIVE" ? (
          <DropdownMenuItem
            className="
        cursor-pointer
        text-red-600
      "
            onClick={() => onDeactivate(user)}
          >
            Deactivate User
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem
            className="
        cursor-pointer
        text-green-600
      "
            onClick={() => onActivate(user)}
          >
            Activate User
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserActions;
