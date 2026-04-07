import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetActivityQuery, useGetAlarmStatusQuery } from "@/features/api/authApi";
import { TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Activity = () => {
  const {
    data: activityLog,
    isSuccess: activitySuccess,
    isLoading,
  } = useGetActivityQuery();

  const params = useParams()


  const { data: alarmStatus, isSuccess: alarmSuccess } = useGetAlarmStatusQuery();

  const [alert, setAlert] = useState();

  useEffect(() => {
    if (alarmStatus) {
      console.log(alarmStatus)
      if (alarmStatus.warning == true)
        setAlert(true)
    }
  }, [alarmSuccess]);

  {
    isLoading ? <div>Loading...</div> : null;
  }

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Recent Activity
          </CardTitle>
          <CardDescription>Latest updates from your courses</CardDescription>
        </CardHeader>
        <CardContent>
          {alert ? <Warning alarmStatus={alarmStatus} /> : null}
          {activityLog?.activities?.length >= 1 ? activityLog?.activities?.map((activity, index) => {
            return <Box activity={activity} key={index}></Box>;
          }) : "No Activities"}
        </CardContent>
      </Card>
    </div>
  );
};

const Box = ({ activity, index }) => {
  return (
    <div className="space-y-4 mb-2">
      <div
        key={index}
        className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800"
      >
        <div>
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {activity.action}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {activity.actionDes}
          </p>
        </div>
        <span className="text-xs text-gray-400">{activity.timestamp}</span>
      </div>
    </div>
  );
};

const Warning = ({ alarmStatus }) => {
  return (
    <div className="space-y-4 mb-2 ">
      <div
        className="flex items-center justify-between p-3 rounded-lg bg-red-700 "
      >
        <div>
          <p className="text-sm font-medium text-gray-100 dark:text-white">
            Warning
          </p>
          <p className="text-xs text-gray-100 dark:text-gray-100">
            {alarmStatus.message}
          </p>
        </div>
        <span className="text-xs text-gray-100">Warning</span>
      </div>
    </div>
  )
}

export default Activity;
