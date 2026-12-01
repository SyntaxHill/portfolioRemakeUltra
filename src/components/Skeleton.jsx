import React from "react";
export default function Skeleton() {
  return <div className="skeleton-wrap">
    <div className="skeleton-hero"><div><i/><i/><i/><i/></div><b/></div>
    {[1,2,3].map(n => <div className="skeleton-row" key={n}><i/><i/><i/></div>)}
  </div>;
}
