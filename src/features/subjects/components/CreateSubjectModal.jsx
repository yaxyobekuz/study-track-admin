// Toast
import { toast } from "sonner";

// Components
import InputField from "@/shared/components/ui/input/InputField";
import Button from "@/shared/components/ui/button/Button";
import ResponsiveModal from "@/shared/components/ui/ResponsiveModal";
import Switch from "@/shared/components/ui/switch/Switch";

// Hooks
import useObjectState from "@/shared/hooks/useObjectState";
import { useCreateSubject } from "@/features/subjects/queries/subjects.mutations";

const CreateSubjectModal = () => (
  <ResponsiveModal name="createSubject" title="Yangi fan">
    <Content />
  </ResponsiveModal>
);

const Content = ({ close, isLoading, setIsLoading }) => {
  const { mutate: createSubject } = useCreateSubject();

  const { name, description, skillTests, state, setField } = useObjectState({
    name: "",
    description: "",
    skillTests: false,
  });

  const handleCreateSubject = (e) => {
    e.preventDefault();
    setIsLoading(true);

    createSubject(state, {
      onSuccess: () => {
        close();
        toast.success("Fan yaratildi");
      },
      onError: (err) => {
        toast.error(err.response?.data?.message || "Xatolik yuz berdi");
      },
      onSettled: () => setIsLoading(false),
    });
  };

  return (
    <form onSubmit={handleCreateSubject} className="space-y-3.5">
      <InputField
        required
        name="name"
        value={name}
        label="Fan nomi"
        onChange={(e) => setField("name", e.target.value)}
      />

      <InputField
        type="textarea"
        name="description"
        value={description}
        label="Tavsif (ixtiyoriy)"
        onChange={(e) => setField("description", e.target.value)}
      />

      {/* ⚠️ READING/WRITING TANLOVI SHU BELGIGA BOG'LIQ: diagnostika
          testini tuzishda ko'nikma ustuni faqat belgisi yoqilgan fanda
          chiqadi (serverda `education.md` §17). Fan nomidan taxmin
          qilinmaydi — qaror shu yerda, ongli ravishda qabul qilinadi. */}
      <label className="flex items-start justify-between gap-4 rounded-xl bg-gray-50 p-3">
        <span className="min-w-0">
          <span className="block text-sm text-gray-800">
            Reading / Writing testlari
          </span>
          <span className="block text-xs text-gray-400">
            Diagnostikada o'qib tushunish va yozma ish testlarini tuzish mumkin
            bo'ladi. Odatda faqat ingliz tili uchun yoqiladi.
          </span>
        </span>
        <Switch
          checked={Boolean(skillTests)}
          onChange={(value) => setField("skillTests", value)}
        />
      </label>

      <div className="flex flex-col-reverse gap-3.5 w-full mt-5 xs:m-0 xs:flex-row xs:justify-end">
        <Button
          type="button"
          className="w-full xs:w-32"
          variant="secondary"
          onClick={close}
        >
          Bekor qilish
        </Button>

        <Button
          autoFocus
          className="w-full xs:w-32"
          variant="default"
          disabled={isLoading}
        >
          Yaratish
          {isLoading && "..."}
        </Button>
      </div>
    </form>
  );
};

export default CreateSubjectModal;
