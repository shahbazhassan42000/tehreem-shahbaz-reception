"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { invite } from "@/lib/invite";

const stops = [
  { label: "The day", title: invite.weekday, detail: invite.date },
  { label: "The hour", title: "5 pm", detail: "In the golden light before sunset" },
  { label: "The place", title: invite.venue.name, detail: invite.venue.address, href: invite.venue.mapsUrl },
];

/** Each lantern lights when it comes into view. */
export function Lanterns() {
  return (
    <ul className="lanterns">
      {stops.map((stop, i) => (
        <motion.li
          key={stop.label}
          className="lantern"
          initial="unlit"
          whileInView="lit"
          viewport={{ once: true, amount: 0.55 }}
          transition={{ delay: i * 0.45 }}
        >
          <div className="lantern-hang" aria-hidden="true">
            <motion.span
              className="lantern-glow"
              variants={{ unlit: { opacity: 0 }, lit: { opacity: 1 } }}
              transition={{ duration: 1.6, delay: i * 0.45 }}
            />
            <Image
              className="lantern-body"
              src="/images/lantern.webp"
              alt=""
              width={320}
              height={1287}
              sizes="150px"
            />
            <motion.div
              className="lantern-flame"
              variants={{ unlit: { opacity: 0 }, lit: { opacity: 1 } }}
              transition={{ duration: 1.1, delay: i * 0.45 }}
            >
              <Image
                className="lantern-body"
                src="/images/lantern.webp"
                alt=""
                width={320}
                height={1287}
                sizes="150px"
              />
            </motion.div>
          </div>
          <div className="lantern-copy">
            <p className="lantern-label">{stop.label}</p>
            <h2>{stop.title}</h2>
            <p>{stop.detail}</p>
            {stop.href && (
              <a href={stop.href} target="_blank" rel="noreferrer">
                Open in Google Maps
              </a>
            )}
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
