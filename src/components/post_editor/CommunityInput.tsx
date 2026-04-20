"use client";

import { UniqueArray } from "@/hooks/useUniqueArray";
import { useEffect, useState } from "react";
import { debounce } from "lodash";
import { AutoComplete, AutoCompleteChangeEvent } from "primereact/autocomplete";
import { useLemmyClient } from "@/hooks/useLemmyClient";
import { LemmyHttp } from "lemmy-js-client";
import { useDebouncedState } from "@/hooks/useDebouncedState";
import { Button } from 'primereact/button';
import { setState } from "@/types/react";
import { LemmyCommunity } from "@/types/LemmyCommunity";

export type CommunityInputProps = {
    selected: LemmyCommunity[],
    setSelected: setState<LemmyCommunity[]>,
    client: LemmyHttp
};

export function CommunityInput(props: CommunityInputProps) {
    const [autoResults, setAutoResults] = useState<LemmyCommunity[]>([]);


    const search = debounce((query: string) => {
        console.log("search");
        if (query === "") {
            console.log("empty");
            setAutoResults([]);
            return;
        }

        props.client.search({
            q: query,
            type_: "Communities",
            sort: "TopAll",
            page: 1,
            limit: 20,
            listing_type: "All",
        }).then((comms) => {
            console.log("cow back", comms.communities.map((comm) => comm.community.name));
            setAutoResults(comms.communities.map((comm) => {
                return {
                    id: comm.community.id,
                    name: comm.community.name,
                    instance_id: comm.community.instance_id,
                };
            }));
        });
    });

    return (
        <div>
            <AutoComplete
                field="name"
                multiple
                value={props.selected}
                suggestions={autoResults}
                completeMethod={(e) => search(e.query)}
                onChange={(e) => props.setSelected(e.value)}
            //multiple={true}
            />
            {/* <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={handleSearchChange}
            /> */}
        </div>
    );
}
