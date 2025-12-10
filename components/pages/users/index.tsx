"use client";

import { Button } from "@/components/ui/button";
import UserService from "@/services/users.service";
import { User } from "@/types/user";
import { useQuery } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { useRouter } from "next/navigation";

const UsersIndex = () => {
  const router = useRouter();
  const { data, isLoading } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: () => UserService.getAllUsers(),
    enabled: true,
  });

  if (isLoading) return <Loader />;

  return (
    <section>
      <h1 className="text-2xl font-bold font-bricolage mb-10">List of Users</h1>
      <ul className="space-y-4">
        {data && data?.length > 0 ? (
          data?.map((user: User) => (
            <li key={user.id}>
              <Button
                variant={"ghost"}
                className="cursor-pointer"
                onClick={() => {
                  router.push(`/users/${user.id}`);
                }}
              >
                {user.firstName} {user.lastName}
              </Button>
            </li>
          ))
        ) : (
          <div>No Users Found</div>
        )}
      </ul>
    </section>
  );
};

export default UsersIndex;
