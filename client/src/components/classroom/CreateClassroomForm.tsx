"use client";
import { FormControl } from "../ui/form";
import { useFieldArray, useForm } from "react-hook-form";
import { SubmitHandler } from "react-hook-form";
import { useEffect, useState } from "react";
import { FormField, FormItem, FormLabel } from "../ui/form";
import { FieldValues } from "react-hook-form";
import { Form } from "../ui/form";
import { Input } from "../ui/input";
import { CalendarDays, Clock3, Loader2, PlusCircle } from "lucide-react";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { ClassHours, ClassMinutes, WeekDays } from "@/constants/classroom";
import { ScrollArea } from "../ui/scroll-area";
import { createClassroom } from "@/services/Classroom";

const CreateClassroomForm = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [days, setDays] = useState<{ value: string }[]>([]);
  const [isAddDisabled, setIsAddDisabled] = useState<boolean>(true);

  const router = useRouter();
  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    setLoading(true);
    data.classDays = data.classDays.map((day: { value: string }) => day.value);
    data.classDays = data.classDays.filter((day: string) => day !== "");
    data.startTime = data.startTime.hour + ":" + data.startTime.minute;
    data.endTime = data.endTime.hour + ":" + data.endTime.minute;
    const result = await createClassroom(data);
    if (result?.success) {
      toast.success(result?.message, { duration: 3000 });
      router.push("/");
      setLoading(false);
    } else {
      toast.error(result?.message, { duration: 3000 });
      setLoading(false);
    }
  };
  const form = useForm({
    defaultValues: {
      courseTitle: "",
      courseCode: "",
      classDays: [{ value: "" }],
      startTime: { hour: "", minute: "" },
      endTime: { hour: "", minute: "" },
    },
  });

  const { startTime, endTime, classDays } = form.watch();
  const { append: appendClassDay, fields: classDaysFields } = useFieldArray({
    control: form.control,
    name: "classDays",
  });
  const addClassDay = () => {
    appendClassDay({ value: "" });
  };

  const handleEndHourDisabled = (hour: string) => {
    const hourNumber = Number(hour);
    const startTimeHourNumber = Number(startTime.hour);
    if (startTimeHourNumber <= hourNumber) {
      return false;
    } else {
      return true;
    }
  };
  const handleEndMinuteDisabled = (minute: string) => {
    const minuteNumber = Number(minute);
    const startTimeHourNumber = Number(startTime.hour);
    const endTimeHourNumber = Number(endTime.hour);
    const startTimeMinuteNumber = Number(startTime.minute);
    if (startTimeMinuteNumber < minuteNumber) {
      return false;
    } else if (startTimeMinuteNumber >= minuteNumber) {
      if (startTimeHourNumber === endTimeHourNumber) {
        return true;
      } else {
        return false;
      }
    }
  };
  const handleClassDayDisabled = (classDay: string) => {
    const isDisabled = classDays.find((day) => day.value === classDay);
    if (isDisabled) {
      return true;
    } else {
      return false;
    }
  };
  useEffect(() => {
    const days = classDays.filter((day) => day.value !== "");
    if (classDaysFields.length >= 7) {
      setIsAddDisabled(true);
    } else if (classDaysFields.length > days.length) {
      setIsAddDisabled(true);
    } else {
      setIsAddDisabled(false);
    }
  }, [classDaysFields.length, classDays, days]);
  const onChangeDay = () => {
    const days = classDays.filter((day) => day.value !== "");
    setDays(days);
  };

  return loading ? (
    <div className="flex min-h-[calc(100vh-96px)] items-center justify-center bg-white">
      <Loader2
        aria-label="Creating classroom"
        className="size-9 animate-spin text-[#4eab60]"
      />
    </div>
  ) : (
    <main className="relative isolate min-h-[calc(100vh-96px)] overflow-hidden bg-white px-4 py-10 sm:px-8 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-136"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(98, 195, 119, 0.13), transparent 75%)",
        }}
      />
      <section className="mx-auto max-w-3xl">
        <header className="mb-8 sm:mb-10">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-[#5A7D65]">
            <span className="size-2 rounded-full bg-[#63c377]" />
            BUILD YOUR CLASS SPACE
          </p>
          <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#26332a] sm:text-5xl">
            Create a classroom
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#68736b] sm:text-base">
            Add your course details and weekly schedule to get your classroom
            ready for students.
          </p>
        </header>

        <div className="relative isolate rounded-3xl p-px">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl"
            style={{
              background:
                "linear-gradient(125deg, #62C377, #e1f0e3 32%, #a8d9b1 64%, #62C377)",
            }}
          />
          <div className="relative rounded-[23px] bg-white p-5 shadow-[0_20px_60px_-34px_rgba(47,97,56,0.28)] sm:p-8">
            <div className="mb-7">
              <h2 className="text-xl font-semibold tracking-tight text-[#26332a]">
                Course details
              </h2>
              <p className="mt-1 text-sm leading-6 text-[#68736b]">
                Set the course name, code, and meeting times.
              </p>
            </div>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex w-full flex-col gap-7"
              >
                <FormField
                  control={form.control}
                  name="courseTitle"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel className="text-sm font-medium text-[#354238]">
                        Course title
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Data Structure"
                          {...field}
                          value={field.value || ""}
                          className="h-12 rounded-xl border-[#dce7de] bg-[#fbfdfb] px-4 placeholder:text-[#9aa49c] focus-visible:border-[#8bc996] focus-visible:ring-[#62c377]/20"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="courseCode"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel className="text-sm font-medium text-[#354238]">
                        Course code
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="CSE101.1"
                          {...field}
                          value={field.value || ""}
                          className="h-12 rounded-xl border-[#dce7de] bg-[#fbfdfb] px-4 placeholder:text-[#9aa49c] focus-visible:border-[#8bc996] focus-visible:ring-[#62c377]/20"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <div className="flex w-full flex-col gap-4 rounded-2xl border border-[#e7ece8] bg-[#f7faf7] p-4 sm:p-5">
                  <div className="flex items-center justify-between w-full ">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-[#eaf5ec] text-[#5A7D65]">
                        <CalendarDays aria-hidden="true" className="size-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-[#303b33]">
                          Class days
                        </h3>
                        <p className="mt-0.5 text-xs text-[#818a83]">
                          Choose each day your class meets.
                        </p>
                      </div>
                    </div>
                    <Button
                      disabled={isAddDisabled}
                      variant="outline"
                      type="button"
                      size="icon"
                      onClick={addClassDay}
                      aria-label="Add class day"
                      className="size-10 rounded-xl border-[#dce7de] bg-white text-[#4eab60] shadow-sm hover:border-[#b8d5be] hover:bg-[#eef7ef] disabled:text-gray-300"
                    >
                      <PlusCircle aria-hidden="true" className="size-4" />
                    </Button>
                  </div>
                  {classDaysFields.map((day, idx) => (
                    <FormField
                      key={idx}
                      control={form.control}
                      name={`classDays.${idx}.value`}
                      render={({ field }) => (
                        <FormItem className="w-full duration-100">
                          <FormLabel></FormLabel>

                          <FormControl>
                            <Select
                              {...field}
                              value={field.value}
                              onValueChange={(e) => {
                                field.onChange(e);
                                onChangeDay();
                              }}
                            >
                              <FormControl>
                                <SelectTrigger className="h-12 w-full rounded-xl border-[#dce7de] bg-white shadow-none focus:ring-[#62c377]/20">
                                  <SelectValue
                                    placeholder={`Select Class Day ${idx + 1}`}
                                  />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="border-[#e4eee6] bg-white">
                                {WeekDays.map((day) => (
                                  <SelectItem
                                    key={day}
                                    value={day}
                                    disabled={handleClassDayDisabled(day)}
                                  >
                                    {day}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <section className="flex flex-col gap-4 rounded-2xl border border-[#e7ece8] bg-[#f7faf7] p-4 sm:p-5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-[#eaf5ec] text-[#5A7D65]">
                        <Clock3 aria-hidden="true" className="size-4" />
                      </span>
                      <h3 className="text-sm font-semibold text-[#303b33]">
                        Start time
                      </h3>
                    </div>
                    <div className="flex items-center justify-start gap-3">
                      <FormField
                        control={form.control}
                        name={`startTime.hour`}
                        render={({ field }) => (
                          <FormItem className="w-full">
                            <FormLabel></FormLabel>

                            <FormControl>
                              <Select
                                {...field}
                                value={field.value}
                                onValueChange={field.onChange}
                              >
                                <FormControl>
                                  <SelectTrigger className="h-12 w-full rounded-xl border-[#dce7de] bg-white shadow-none focus:ring-[#62c377]/20">
                                    <SelectValue placeholder={`Hour`} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="border-[#e4eee6] bg-white">
                                  <ScrollArea className="h-[20vh]">
                                    {ClassHours.map((hour, idx) => (
                                      <SelectItem key={idx} value={hour}>
                                        {hour}
                                      </SelectItem>
                                    ))}
                                  </ScrollArea>
                                </SelectContent>
                              </Select>
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name={`startTime.minute`}
                        render={({ field }) => (
                          <FormItem className="w-full">
                            <FormLabel></FormLabel>

                            <FormControl>
                              <Select
                                {...field}
                                value={field.value}
                                onValueChange={field.onChange}
                              >
                                <FormControl>
                                  <SelectTrigger className="h-12 w-full rounded-xl border-[#dce7de] bg-white shadow-none focus:ring-[#62c377]/20">
                                    <SelectValue placeholder={`Minute`} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="border-[#e4eee6] bg-white">
                                  <ScrollArea className="h-[20vh]">
                                    {ClassMinutes.map((hour, idx) => (
                                      <SelectItem key={idx} value={hour}>
                                        {hour}
                                      </SelectItem>
                                    ))}
                                  </ScrollArea>
                                </SelectContent>
                              </Select>
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </section>
                  <section className="flex flex-col gap-4 rounded-2xl border border-[#e7ece8] bg-[#f7faf7] p-4 sm:p-5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-[#eaf5ec] text-[#5A7D65]">
                        <Clock3 aria-hidden="true" className="size-4" />
                      </span>
                      <h3 className="text-sm font-semibold text-[#303b33]">
                        End time
                      </h3>
                    </div>
                    <div className="flex items-center justify-start gap-3">
                      <FormField
                        control={form.control}
                        name={`endTime.hour`}
                        render={({ field }) => (
                          <FormItem className="w-full">
                            <FormLabel></FormLabel>

                            <FormControl>
                              <Select
                                disabled={
                                  startTime.hour && startTime.minute
                                    ? false
                                    : true
                                }
                                {...field}
                                value={field.value}
                                onValueChange={field.onChange}
                              >
                                <FormControl>
                                  <SelectTrigger className="h-12 w-full rounded-xl border-[#dce7de] bg-white shadow-none focus:ring-[#62c377]/20">
                                    <SelectValue placeholder={`Hour`} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="border-[#e4eee6] bg-white">
                                  <ScrollArea className="h-[20vh]">
                                    {ClassHours.map((hour, idx) => (
                                      <SelectItem
                                        key={idx}
                                        value={hour}
                                        disabled={handleEndHourDisabled(hour)}
                                      >
                                        {hour}
                                      </SelectItem>
                                    ))}
                                  </ScrollArea>
                                </SelectContent>
                              </Select>
                            </FormControl>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`endTime.minute`}
                        render={({ field }) => (
                          <FormItem className="w-full">
                            <FormLabel></FormLabel>

                            <FormControl>
                              <Select
                                disabled={
                                  startTime.hour && startTime.minute
                                    ? false
                                    : true
                                }
                                {...field}
                                value={field.value}
                                onValueChange={field.onChange}
                              >
                                <FormControl>
                                  <SelectTrigger className="h-12 w-full rounded-xl border-[#dce7de] bg-white shadow-none focus:ring-[#62c377]/20">
                                    <SelectValue placeholder={`Minute`} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="border-[#e4eee6] bg-white">
                                  <ScrollArea className="h-[20vh]">
                                    {ClassMinutes.map((minute, idx) => (
                                      <SelectItem
                                        key={idx}
                                        value={minute}
                                        disabled={handleEndMinuteDisabled(
                                          minute,
                                        )}
                                      >
                                        {minute}
                                      </SelectItem>
                                    ))}
                                  </ScrollArea>
                                </SelectContent>
                              </Select>
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </section>
                </div>

                <div className="border-t border-[#edf1ed] pt-6">
                  <Button
                    type="submit"
                    disabled={
                      classDays.length < 1 ||
                      startTime.hour === "" ||
                      startTime.minute === "" ||
                      endTime.hour === "" ||
                      endTime.minute === ""
                    }
                    className="min-h-12 w-full rounded-full bg-[#63c377] text-sm font-medium text-white shadow-[0_8px_20px_rgba(98,195,119,0.2)] transition-colors hover:bg-[#4eab60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4eab60] disabled:bg-[#a8d9b1] sm:w-auto sm:min-w-48"
                  >
                    Create classroom
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CreateClassroomForm;
