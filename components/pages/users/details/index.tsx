"use client";

import { Card, CardTitle } from "@/components/ui/card";
import UserService from "@/services/users.service";
import { User } from "@/types/user";
import { useQuery } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { useParams } from "next/navigation";

const UserDetailIndex = () => {
  const { id } = useParams();

  const { data, isLoading } = useQuery<User>({
    queryKey: ["usersDetail", id],
    queryFn: () => UserService.getUser(id as unknown as number),
  });

  if (isLoading)
    return (
      <div className="w-screen h-screen flex items-center justify-center">
        <Loader />
      </div>
    );

  return (
    <div>
      <Card className="p-6">
        <CardTitle>
          {data?.firstName} {data?.lastName}
        </CardTitle>
      </Card>
    </div>
  );
};

export default UserDetailIndex;
