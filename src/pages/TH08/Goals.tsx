import { Card, Progress, Button } from "antd";
import { useState } from "react";

export default () => {
  const [goals, setGoals] = useState<any[]>([
    {id:1, name:"Giảm cân", current:50, target:70}
  ]);

  return (
    <>
      {goals.map(g=>(
        <Card key={g.id} title={g.name}>
          <Progress percent={(g.current/g.target)*100}/>
        </Card>
      ))}
    </>
  );
};