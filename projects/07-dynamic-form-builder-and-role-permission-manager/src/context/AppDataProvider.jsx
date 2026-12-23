import { useCallback, useEffect, useMemo, useState } from "react";

import { createSeedData } from "../data/seedData";
import { AppDataContext } from "./appDataContext";
import { cloneData, createId, readStoredData, writeStoredData } from "../utils/storage";

const addActivity = (data, message, kind = "update") => ({
    ...data,
    activity: [
        {
            id: createId("activity"),
            kind,
            message,
            createdAt: new Date().toISOString(),
        },
        ...data.activity,
    ].slice(0, 12),
});

const AppDataProvider = ({ children }) => {
    const [data, setData] = useState(() => readStoredData() ?? createSeedData());

    useEffect(() => {
        writeStoredData(data);
    }, [data]);

    const createForm = useCallback((values) => {
        const id = createId("form");
        const now = new Date().toISOString();
        const form = {
            ...values,
            id,
            status: values.status ?? "Draft",
            owner: values.owner ?? "Ashish Ranjan",
            submissions: 0,
            fields: values.fields ?? [],
            updatedAt: now,
        };

        setData((current) =>
            addActivity(
                { ...current, forms: [form, ...current.forms] },
                `Created form “${form.name}”`,
                "success",
            ),
        );
        return id;
    }, []);

    const updateForm = useCallback((id, values) => {
        setData((current) => {
            const existing = current.forms.find((form) => form.id === id);
            if (!existing) return current;

            const updated = { ...existing, ...values, updatedAt: new Date().toISOString() };
            return addActivity(
                {
                    ...current,
                    forms: current.forms.map((form) => (form.id === id ? updated : form)),
                },
                `Updated form “${updated.name}”`,
            );
        });
    }, []);

    const duplicateForm = useCallback((id) => {
        setData((current) => {
            const source = current.forms.find((form) => form.id === id);
            if (!source) return current;

            const copy = {
                ...cloneData(source),
                id: createId("form"),
                name: `${source.name} copy`,
                status: "Draft",
                submissions: 0,
                updatedAt: new Date().toISOString(),
            };
            copy.fields = copy.fields.map((field) => ({
                ...field,
                id: createId("field"),
            }));

            return addActivity(
                { ...current, forms: [copy, ...current.forms] },
                `Duplicated “${source.name}”`,
                "success",
            );
        });
    }, []);

    const deleteForm = useCallback((id) => {
        setData((current) => {
            const form = current.forms.find((item) => item.id === id);
            if (!form) return current;
            return addActivity(
                { ...current, forms: current.forms.filter((item) => item.id !== id) },
                `Deleted form “${form.name}”`,
                "warning",
            );
        });
    }, []);

    const createRole = useCallback((values) => {
        const id = createId("role");
        const role = {
            ...values,
            id,
            status: values.status ?? "Active",
            members: values.members ?? [],
            permissions: values.permissions ?? [],
            updatedAt: new Date().toISOString(),
        };
        setData((current) =>
            addActivity(
                { ...current, roles: [role, ...current.roles] },
                `Created role “${role.name}”`,
                "success",
            ),
        );
        return id;
    }, []);

    const updateRole = useCallback((id, values) => {
        setData((current) => {
            const existing = current.roles.find((role) => role.id === id);
            if (!existing) return current;
            const updated = { ...existing, ...values, updatedAt: new Date().toISOString() };
            return addActivity(
                {
                    ...current,
                    roles: current.roles.map((role) => (role.id === id ? updated : role)),
                },
                `Updated role “${updated.name}”`,
            );
        });
    }, []);

    const deleteRole = useCallback((id) => {
        setData((current) => {
            const role = current.roles.find((item) => item.id === id);
            if (!role) return current;
            return addActivity(
                { ...current, roles: current.roles.filter((item) => item.id !== id) },
                `Deleted role “${role.name}”`,
                "warning",
            );
        });
    }, []);

    const resetDemoData = useCallback(() => {
        setData(createSeedData());
    }, []);

    const value = useMemo(
        () => ({
            ...data,
            createForm,
            updateForm,
            duplicateForm,
            deleteForm,
            createRole,
            updateRole,
            deleteRole,
            resetDemoData,
        }),
        [
            data,
            createForm,
            updateForm,
            duplicateForm,
            deleteForm,
            createRole,
            updateRole,
            deleteRole,
            resetDemoData,
        ],
    );

    return (
        <AppDataContext.Provider value={value}>
            {children}
        </AppDataContext.Provider>
    );
};

export default AppDataProvider;
