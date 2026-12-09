import { getClassroomContents } from "@/services/Content";
import ContentCard from "./ContentCard";
import { IContent } from "@/types/content";
import { IJwtDecodedUser } from "@/types/user";
import { getClassroomAssignments } from "@/services/assignment";
import { IAssignment } from "@/types/assignment";
import AssignmentCard from "./assignment/AssignmentCard";

const ContentContainer = async ({
  classroomId,
  currentUser,
}: {
  classroomId: string;
  currentUser: IJwtDecodedUser;
}) => {
  const { data } = await getClassroomContents(classroomId);
  const contents: IContent[] = data.contents;
  const faculty = data.faculty;
  const { data: assignments } = await getClassroomAssignments(classroomId);
  const allContents = [...contents, ...assignments];
  allContents.sort(
    (a: IContent | IAssignment, b: IContent | IAssignment) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="w-full my-12 flex flex-col gap-4">
      {allContents?.map((content: IContent | IAssignment) => (
        <div key={content._id}>
          {Object.keys(content).includes("totalMarks") ? (
            <AssignmentCard
              faculty={faculty}
              classroomId={classroomId}
              assignment={content as IAssignment}
            />
          ) : (
            <ContentCard
              currentUser={currentUser}
              content={content as IContent}
              faculty={faculty}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default ContentContainer;
