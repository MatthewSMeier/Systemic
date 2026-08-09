"use client";

import { useMemo } from "react";

import {
  CapacityAssumptions,
} from "@/types/practice";


interface Props {

  assumptions: CapacityAssumptions;

  onChange: (
    assumptions: CapacityAssumptions
  ) => void;

}


export default function CapacityEstimator({
  assumptions,
  onChange,
}: Props) {


  const calculations = useMemo(() => {

    const dailyVideos =
      assumptions.dailyUsers *
      assumptions.videosPerUser;


    const videosPerSecond =
      dailyVideos / 86_400;


    const storagePerDayGB =
      (
        dailyVideos *
        assumptions.averageVideoSize
      ) / 1_000;


    const storagePerDayTB =
      storagePerDayGB / 1_000;


    const averageUploadMbps =
      (
        storagePerDayGB *
        8 *
        1_000
      ) / 86_400;


    return {

      dailyVideos,

      videosPerSecond,

      storagePerDayTB,

      averageUploadMbps,

    };

  }, [assumptions]);


  function update(
    field: keyof CapacityAssumptions,
    value: number
  ) {

    onChange({

      ...assumptions,

      [field]: value,

    });

  }


  return (

    <div className="
      rounded-2xl
      border
      border-slate-800
      bg-slate-900
      p-8
    ">


      {/* HEADER */}

      <div>

        <p className="
          text-sm
          font-medium
          text-blue-400
        ">

          Step 2

        </p>


        <h2 className="
          mt-2
          text-3xl
          font-bold
        ">

          Capacity Estimation

        </h2>


        <p className="
          mt-3
          max-w-2xl
          leading-7
          text-slate-400
        ">

          Make reasonable assumptions about
          YouTube's scale and estimate the
          resources your system will need.

        </p>

      </div>



      {/* INPUTS */}

      <div className="
        mt-8
        grid
        gap-6
        md:grid-cols-3
      ">


        <InputCard

          label="Daily Active Users"

          value={
            assumptions.dailyUsers
          }

          onChange={(value) =>
            update(
              "dailyUsers",
              value
            )
          }

        />


        <InputCard

          label="Videos / User / Day"

          value={
            assumptions.videosPerUser
          }

          step={0.001}

          onChange={(value) =>
            update(
              "videosPerUser",
              value
            )
          }

        />


        <InputCard

          label="Average Video Size (MB)"

          value={
            assumptions.averageVideoSize
          }

          onChange={(value) =>
            update(
              "averageVideoSize",
              value
            )
          }

        />

      </div>



      {/* RESULTS */}

      <div className="mt-10">


        <h3 className="
          text-lg
          font-semibold
        ">

          Estimated Scale

        </h3>


        <div className="
          mt-4
          grid
          gap-4
          md:grid-cols-2
        ">


          <ResultCard

            label="Videos Uploaded / Day"

            value={
              formatNumber(
                calculations.dailyVideos
              )
            }

          />


          <ResultCard

            label="Uploads / Second"

            value={
              formatNumber(
                calculations.videosPerSecond
              )
            }

          />


          <ResultCard

            label="Storage / Day"

            value={`${
              formatNumber(
                calculations.storagePerDayTB
              )
            } TB`}

          />


          <ResultCard

            label="Average Upload Bandwidth"

            value={`${
              formatNumber(
                calculations.averageUploadMbps
              )
            } Mbps`}

          />

        </div>

      </div>



      {/* TIP */}

      <div className="
        mt-8
        rounded-xl
        border
        border-blue-500/20
        bg-blue-500/5
        p-5
      ">


        <p className="
          font-semibold
          text-blue-300
        ">

          💡 Interview Tip

        </p>


        <p className="
          mt-2
          text-sm
          leading-6
          text-slate-400
        ">

          You don't need exact numbers.
          Interviewers care more about whether
          you can make reasonable assumptions,
          show your calculations, and use the
          results to drive architectural decisions.

        </p>


      </div>


    </div>

  );

}



interface InputCardProps {

  label: string;

  value: number;

  onChange: (
    value: number
  ) => void;

  step?: number;

}


function InputCard({
  label,
  value,
  onChange,
  step = 1,
}: InputCardProps) {


  return (

    <div className="
      rounded-xl
      border
      border-slate-800
      bg-slate-950
      p-5
    ">


      <label className="
        text-sm
        text-slate-400
      ">

        {label}

      </label>


      <input

        type="number"

        value={value}

        step={step}

        onChange={(event) =>
          onChange(
            Number(event.target.value)
          )
        }

        className="
          mt-3
          w-full
          rounded-lg
          border
          border-slate-700
          bg-slate-900
          px-4
          py-3
          text-white
          outline-none
          transition
          focus:border-blue-500
        "

      />


    </div>

  );

}



interface ResultCardProps {

  label: string;

  value: string;

}


function ResultCard({
  label,
  value,
}: ResultCardProps) {


  return (

    <div className="
      rounded-xl
      border
      border-slate-800
      bg-slate-950
      p-5
    ">


      <p className="
        text-sm
        text-slate-500
      ">

        {label}

      </p>


      <p className="
        mt-2
        text-2xl
        font-bold
      ">

        {value}

      </p>


    </div>

  );

}



function formatNumber(
  value: number
): string {


  if (value >= 1_000_000_000) {

    return `${(
      value / 1_000_000_000
    ).toFixed(2)}B`;

  }


  if (value >= 1_000_000) {

    return `${(
      value / 1_000_000
    ).toFixed(2)}M`;

  }


  if (value >= 1_000) {

    return `${(
      value / 1_000
    ).toFixed(2)}K`;

  }


  return value.toFixed(2);

}